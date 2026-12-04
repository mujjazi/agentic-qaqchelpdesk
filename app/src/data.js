const users = [
  { id: 1, name: "Admin User", email: "admin@qahelpdesk.test", password: "Admin@123", role: "admin" },
  { id: 2, name: "Support Agent", email: "agent@qahelpdesk.test", password: "Agent@123", role: "agent" },
  { id: 3, name: "Sara Tester", email: "sara@qahelpdesk.test", password: "Sara@123", role: "user" },
  { id: 4, name: "Omar Tester", email: "omar@qahelpdesk.test", password: "Omar@123", role: "user" },
];

function hoursAgo(hours) {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

function seedTickets() {
  return [
    { title: "Login page crashes on Safari", priority: "high", category: "bug", status: "open", reporterId: 3, hours: 50 },
    { title: "How do I write a test plan?", priority: "low", category: "question", status: "resolved", reporterId: 3, hours: 40 },
    { title: "Selenium tests are flaky in CI", priority: "medium", category: "automation", status: "in_progress", reporterId: 4, hours: 30, assigneeId: 2 },
    { title: "Need help with API testing in Postman", priority: "medium", category: "question", status: "closed", reporterId: 4, hours: 26 },
    { title: "Payment API returns 500 on refund", priority: "critical", category: "bug", status: "open", reporterId: 3, hours: 20 },
    { title: "Reopened: test data cleanup script fails", priority: "high", category: "automation", status: "reopened", reporterId: 4, hours: 10, assigneeId: 2 },
    { title: "Mentor request for performance testing", priority: "low", category: "mentoring", status: "open", reporterId: 4, hours: 5 },
  ].map((t, index) => ({
    id: index + 1,
    title: t.title,
    description: `Seeded ticket: ${t.title}`,
    priority: t.priority,
    category: t.category,
    status: t.status,
    reporterId: t.reporterId,
    assigneeId: t.assigneeId || null,
    createdAt: hoursAgo(t.hours),
    comments: [],
  }));
}

module.exports = { users, seedTickets };
