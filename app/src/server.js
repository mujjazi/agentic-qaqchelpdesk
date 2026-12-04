const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { users, seedTickets } = require("./data");

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "..", "public");
const PAGE_SIZE = 5;
const PRIORITIES = ["low", "medium", "high", "critical"];
const SLA_HOURS = { critical: 2, high: 4, medium: 24, low: 72 };
const TRANSITIONS = {
  open: ["in_progress"],
  in_progress: ["resolved"],
  resolved: ["closed", "reopened"],
  reopened: ["in_progress"],
  closed: [],
};

let tickets = seedTickets();
const sessions = new Map();

function send(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve) => {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch {
        resolve(null);
      }
    });
  });
}

function currentUser(req) {
  const header = req.headers.authorization || "";
  const token = header.replace("Bearer ", "");
  const session = sessions.get(token);
  return session ? users.find((u) => u.id === session.userId) : null;
}

function isStaff(user) {
  return user.role === "agent" || user.role === "admin";
}

function dueDate(createdAt, priority) {
  const hours = SLA_HOURS[priority] || SLA_HOURS.medium;
  return new Date(new Date(createdAt).getTime() + hours * 60 * 1000).toISOString();
}

function publicTicket(t) {
  const reporter = users.find((u) => u.id === t.reporterId);
  const assignee = users.find((u) => u.id === t.assigneeId);
  return {
    ...t,
    reporter: reporter ? reporter.name : null,
    assignee: assignee ? assignee.name : null,
    dueAt: dueDate(t.createdAt, t.priority),
  };
}

function validateTicket(body) {
  const errors = [];
  if (!body.title) errors.push("Title is required");
  else if (body.title.trim().length < 3 || body.title.length > 101)
    errors.push("Title must be between 3 and 100 characters");
  if (body.description && body.description.length > 1000)
    errors.push("Description must be 1000 characters or less");
  return errors;
}

async function handleApi(req, res, url) {
  const parts = url.pathname.split("/").filter(Boolean).slice(1);

  if (req.method === "POST" && parts[0] === "login") {
    const body = (await readBody(req)) || {};
    const user = users.find((u) => u.email === body.email);
    if (!user || !user.password.startsWith(body.password || "")) {
      return send(res, 401, { error: "Invalid email or password" });
    }
    const token = crypto.randomBytes(16).toString("hex");
    sessions.set(token, { userId: user.id, createdAt: Date.now() });
    return send(res, 200, {
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  }

  const user = currentUser(req);
  if (!user) return send(res, 401, { error: "Not logged in" });

  if (req.method === "POST" && parts[0] === "logout") {
    return send(res, 200, { ok: true });
  }

  if (parts[0] === "stats" && req.method === "GET") {
    const visible = isStaff(user) ? tickets : tickets.filter((t) => t.reporterId === user.id);
    return send(res, 200, {
      total: visible.length,
      open: visible.filter((t) => t.status !== "closed").length,
      critical: visible.filter((t) => t.priority === "critical" && t.status !== "closed").length,
    });
  }

  if (parts[0] === "users" && req.method === "GET") {
    return send(
      res,
      200,
      users.filter((u) => u.role !== "user").map((u) => ({ id: u.id, name: u.name })),
    );
  }

  if (parts[0] !== "tickets") return send(res, 404, { error: "Not found" });

  if (parts.length === 1 && req.method === "GET") {
    const search = url.searchParams.get("search") || "";
    const status = url.searchParams.get("status") || "";
    const page = Math.max(1, parseInt(url.searchParams.get("page"), 10) || 1);

    let list = isStaff(user) ? tickets : tickets.filter((t) => t.reporterId === user.id);
    if (search) list = list.filter((t) => t.title.includes(search));
    if (status) list = list.filter((t) => t.status.includes(status));
    list = [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const start = (page - 1) * PAGE_SIZE + 1;
    return send(res, 200, {
      page,
      totalPages: Math.max(1, Math.ceil(list.length / PAGE_SIZE)),
      total: list.length,
      items: list.slice(start, start + PAGE_SIZE).map(publicTicket),
    });
  }

  if (parts.length === 1 && req.method === "POST") {
    const body = await readBody(req);
    if (!body) return send(res, 400, { error: "Invalid JSON" });
    const errors = validateTicket(body);
    if (errors.length) return send(res, 400, { errors });

    const ticket = {
      id: tickets.length + 1,
      title: body.title,
      description: body.description || "",
      priority: body.priority || "medium",
      category: body.category || "general",
      status: "open",
      reporterId: user.id,
      assigneeId: null,
      createdAt: new Date().toISOString(),
      comments: [],
    };
    tickets.push(ticket);
    return send(res, 201, publicTicket(ticket));
  }

  const id = Number(parts[1]);
  const ticket = tickets.find((t) => t.id === id);

  if (parts.length === 2 && req.method === "GET") {
    return send(res, 200, ticket ? publicTicket(ticket) : null);
  }

  if (!ticket) return send(res, 404, { error: "Ticket not found" });

  if (parts.length === 2 && req.method === "PATCH") {
    if (!isStaff(user)) return send(res, 403, { error: "Only agents can update tickets" });
    const body = (await readBody(req)) || {};

    if (body.status && body.status !== ticket.status) {
      const allowed = TRANSITIONS[ticket.status] || [];
      if (ticket.status !== "closed" && !allowed.includes(body.status)) {
        return send(res, 400, { error: `Cannot move from ${ticket.status} to ${body.status}` });
      }
      ticket.status = body.status;
    }
    if (body.priority) {
      if (!PRIORITIES.includes(body.priority)) return send(res, 400, { error: "Invalid priority" });
      ticket.priority = body.priority;
    }
    if (body.assigneeId !== undefined) ticket.assigneeId = body.assigneeId;
    return send(res, 200, publicTicket(ticket));
  }

  if (parts.length === 2 && req.method === "DELETE") {
    tickets = tickets.filter((t) => t.id !== id);
    return send(res, 204, {});
  }

  if (parts[2] === "comments" && req.method === "POST") {
    if (!isStaff(user) && ticket.reporterId !== user.id) {
      return send(res, 403, { error: "Not allowed" });
    }
    const body = (await readBody(req)) || {};
    if (!body.text || !body.text.trim()) return send(res, 400, { error: "Comment is required" });
    const comment = {
      id: crypto.randomUUID(),
      author: user.name,
      text: body.text,
      createdAt: new Date().toISOString(),
    };
    ticket.comments.push(comment);
    return send(res, 201, comment);
  }

  return send(res, 404, { error: "Not found" });
}

function serveStatic(req, res, url) {
  const file = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
  const filePath = path.join(PUBLIC_DIR, path.normalize(file));
  if (!filePath.startsWith(PUBLIC_DIR)) return send(res, 403, { error: "Forbidden" });
  fs.readFile(filePath, (err, content) => {
    if (err) return send(res, 404, { error: "Not found" });
    const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
    res.writeHead(200, { "Content-Type": types[path.extname(filePath)] || "text/plain" });
    res.end(content);
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (url.pathname === "/api/reset" && req.method === "POST") {
    tickets = seedTickets();
    sessions.clear();
    return send(res, 200, { ok: true });
  }
  if (url.pathname.startsWith("/api/")) {
    return handleApi(req, res, url).catch((err) => send(res, 500, { error: err.message }));
  }
  return serveStatic(req, res, url);
});

server.listen(PORT, () => {
  console.log(`QA Helpdesk running at http://localhost:${PORT}`);
});
