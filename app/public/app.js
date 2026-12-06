const state = { token: localStorage.getItem("token"), user: JSON.parse(localStorage.getItem("user") || "null"), page: 1 };

const $ = (id) => document.getElementById(id);

async function api(path, options = {}) {
  const res = await fetch(`/api${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${state.token}` },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const text = await res.text();
  return { status: res.status, data: text ? JSON.parse(text) : null };
}

function formatDate(iso) {
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth())}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function showApp() {
  const loggedIn = Boolean(state.token && state.user);
  $("login-view").hidden = loggedIn;
  $("app-view").hidden = !loggedIn;
  $("user-info").hidden = !loggedIn;
  if (loggedIn) {
    $("user-name").textContent = `${state.user.name} (${state.user.role})`;
    loadStats();
    loadTickets();
  }
}

async function loadStats() {
  const { data } = await api("/stats");
  if (!data) return;
  $("stats").innerHTML = `
    <div class="stat">Total: <strong data-testid="stat-total">${data.total}</strong></div>
    <div class="stat">Open: <strong data-testid="stat-open">${data.open}</strong></div>
    <div class="stat">Critical: <strong data-testid="stat-critical">${data.critical}</strong></div>`;
}

async function loadTickets() {
  const params = new URLSearchParams({ page: state.page, search: $("search").value, status: $("status-filter").value });
  const { data } = await api(`/tickets?${params}`);
  if (!data) return;
  $("ticket-rows").innerHTML = data.items
    .map(
      (t) => `<tr data-testid="ticket-row">
        <td>${t.id}</td>
        <td>${t.title}</td>
        <td class="priority-${t.priority}">${t.priority}</td>
        <td>${t.status}</td>
        <td>${formatDate(t.createdAt)}</td>
        <td>${formatDate(t.dueAt)}</td>
        <td><button data-id="${t.id}" class="view-btn">View</button></td>
      </tr>`,
    )
    .join("");
  $("page-info").textContent = `Page ${data.page} of ${data.totalPages}`;
  $("prev-page").disabled = data.page <= 1;
  document.querySelectorAll(".view-btn").forEach((btn) => btn.addEventListener("click", () => showTicket(btn.dataset.id)));
}

async function showTicket(id, scrollToDetail = true) {
  const { data: t } = await api(`/tickets/${id}`);
  if (!t) return;
  const staff = state.user.role !== "user";
  const detail = $("ticket-detail");
  detail.hidden = false;
  detail.innerHTML = `
    <h3>#${t.id} ${t.title}</h3>
    <p>${t.description}</p>
    <p>Status: <strong data-testid="detail-status">${t.status}</strong> |
       Priority: ${t.priority} | Category: ${t.category}</p>
    <p>Reporter: ${t.reporter} | Assignee: ${t.assignee || "Unassigned"}</p>
    ${
      staff
        ? `<label>Change status
             <select id="new-status" data-testid="new-status">
               ${["open", "in_progress", "resolved", "reopened", "closed"].map((s) => `<option ${s === t.status ? "selected" : ""}>${s}</option>`).join("")}
             </select>
           </label>
           <button id="save-status" data-testid="save-status">Save</button>`
        : ""
    }
    ${state.user.role === "admin" ? `<button id="delete-ticket" data-testid="delete-ticket">Delete</button>` : ""}
    <p id="detail-error" class="error" data-testid="detail-error"></p>
    <h4>Comments</h4>
    <div data-testid="comments">
      ${t.comments.map((c) => `<div class="comment"><strong>${c.author}</strong>: ${c.text}</div>`).join("") || "<p>No comments yet.</p>"}
    </div>
    <form id="comment-form">
      <textarea id="comment-text" data-testid="comment-text" placeholder="Add a comment"></textarea>
      <button type="submit" data-testid="add-comment">Add comment</button>
    </form>`;

  if (scrollToDetail) {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    detail.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    detail.focus({ preventScroll: true });
  }
  if (staff) {
    $("save-status").addEventListener("click", async () => {
      const res = await api(`/tickets/${t.id}`, { method: "PATCH", body: { status: $("new-status").value } });
      if (res.status !== 200) $("detail-error").textContent = res.data.error;
      else refresh(t.id);
    });
  }
  if ($("delete-ticket")) {
    $("delete-ticket").addEventListener("click", async () => {
      await api(`/tickets/${t.id}`, { method: "DELETE" });
      detail.hidden = true;
      refresh();
    });
  }
  $("comment-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const res = await api(`/tickets/${t.id}/comments`, { method: "POST", body: { text: $("comment-text").value } });
    if (res.status !== 201) $("detail-error").textContent = res.data.error;
    else refresh(t.id);
  });
}

function refresh(ticketId) {
  loadStats();
  loadTickets();
  if (ticketId) showTicket(ticketId, false);
}

$("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  $("login-error").textContent = "";
  const { status, data } = await api("/login", {
    method: "POST",
    body: { email: $("email").value, password: $("password").value },
  });
  if (status !== 200) {
    $("login-error").textContent = data.error;
    return;
  }
  state.token = data.token;
  state.user = data.user;
  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));
  showApp();
});

$("logout-btn").addEventListener("click", async () => {
  await api("/logout", { method: "POST" });
  localStorage.clear();
  state.token = null;
  state.user = null;
  showApp();
});

$("ticket-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  $("ticket-error").textContent = "";
  const { status, data } = await api("/tickets", {
    method: "POST",
    body: {
      title: $("title").value,
      description: $("description").value,
      priority: $("priority").value,
      category: $("category").value,
    },
  });
  if (status !== 201) {
    $("ticket-error").textContent = (data.errors || [data.error]).join(", ");
    return;
  }
  $("ticket-form").reset();
  state.page = 1;
  refresh();
});

$("search").addEventListener("input", () => {
  state.page = 1;
  loadTickets();
});
$("status-filter").addEventListener("change", () => {
  state.page = 1;
  loadTickets();
});
$("prev-page").addEventListener("click", () => {
  state.page -= 1;
  loadTickets();
});
$("next-page").addEventListener("click", () => {
  state.page += 1;
  loadTickets();
});

showApp();
