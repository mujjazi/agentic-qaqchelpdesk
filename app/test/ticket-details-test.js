const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function createMockElement(id) {
  return {
    id,
    hidden: id === "ticket-detail",
    innerHTML: "",
    textContent: "",
    value: "",
    disabled: false,
    dataset: {},
    scrolledWith: null,
    focusedWith: null,
    listeners: {},
    addEventListener(event, handler) {
      this.listeners[event] = handler;
    },
    scrollIntoView(opts) {
      this.scrolledWith = opts;
    },
    focus(opts) {
      this.focusedWith = opts;
    },
  };
}

function loadAppContext(reducedMotion = false) {
  const elements = new Map();
  const getEl = (id) => {
    if (!elements.has(id)) elements.set(id, createMockElement(id));
    return elements.get(id);
  };

  const ticketMock = {
    id: 1,
    title: "Login page crashes",
    description: "Details here",
    status: "open",
    priority: "high",
    category: "bug",
    reporter: "Admin",
    assignee: null,
    comments: [],
  };

  const sandbox = {
    localStorage: {
      getItem: (key) => {
        if (key === "token") return "test-token";
        if (key === "user") return JSON.stringify({ id: 1, name: "Admin", role: "admin" });
        return null;
      },
      setItem: () => {},
      clear: () => {},
    },
    document: {
      getElementById: getEl,
      querySelectorAll: () => [],
    },
    fetch: async (url) => {
      if (url.startsWith("/api/tickets/1")) {
        return { status: 200, text: async () => JSON.stringify(ticketMock) };
      }
      if (url.startsWith("/api/tickets?")) {
        return {
          status: 200,
          text: async () => JSON.stringify({ page: 1, totalPages: 1, total: 1, items: [] }),
        };
      }
      if (url === "/api/stats") {
        return { status: 200, text: async () => JSON.stringify({ total: 1, open: 1, critical: 0 }) };
      }
      return { status: 200, text: async () => "{}" };
    },
    URLSearchParams,
    Date,
    String,
    Boolean,
    JSON,
    window: {
      matchMedia: () => ({ matches: reducedMotion }),
    },
  };

  const appCode = fs.readFileSync(path.join(__dirname, "..", "public", "app.js"), "utf8");
  vm.createContext(sandbox);
  vm.runInContext(appCode, sandbox);
  return { sandbox, elements };
}

describe("Ticket detail view accessibility and scrolling (#1)", () => {
  it("reveals ticket-detail, scrolls it into view, and focuses it when View is clicked", async () => {
    const { sandbox, elements } = loadAppContext();
    await sandbox.showTicket(1);

    const detail = elements.get("ticket-detail");
    assert.equal(detail.hidden, false);
    assert.deepEqual({ ...detail.scrolledWith }, { behavior: "smooth", block: "start" });
    assert.deepEqual({ ...detail.focusedWith }, { preventScroll: true });
  });

  it("uses non-animated scrolling when reduced motion is requested", async () => {
    const { sandbox, elements } = loadAppContext(true);
    await sandbox.showTicket(1);

    const detail = elements.get("ticket-detail");
    assert.deepEqual({ ...detail.scrolledWith }, { behavior: "auto", block: "start" });
  });

  it("does not re-scroll when refresh() updates an already-open ticket", async () => {
    const { sandbox, elements } = loadAppContext();
    sandbox.refresh(1);
    await new Promise((r) => setTimeout(r, 10));

    const detail = elements.get("ticket-detail");
    assert.equal(detail.hidden, false);
    assert.equal(detail.scrolledWith, null);
    assert.equal(detail.focusedWith, null);
  });

  it("includes tabindex=-1 on #ticket-detail in index.html for keyboard focus", () => {
    const html = fs.readFileSync(path.join(__dirname, "..", "public", "index.html"), "utf8");
    assert.match(html, /id="ticket-detail"[^>]*tabindex="-1"/);
  });
});
