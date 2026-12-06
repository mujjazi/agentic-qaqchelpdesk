// Drafts a "QA job market skills report" from public job postings.
//
// How it works:
//   1. Downloads recent postings from the free Arbeitnow job board API.
//   2. Keeps postings whose title looks like a software QA / testing role.
//   3. Counts which skills and tools the postings mention.
//   4. Writes a Markdown report with suggested challenge ideas.
//
// Safety rules:
//   - Only counts are published. No posting text, titles, company names or
//     links to individual postings are copied into the report.
//   - Posting text is untrusted input. It is only matched against our own fixed
//     keyword list and never written to the report, and it is never sent to an AI.
//   - A human decides which challenge ideas to build (see CONTRIBUTING.md).
//
// Usage:
//   node scripts/job-trends.js            writes job-trends-report.md
//   node scripts/job-trends.js --print    prints the report instead

const fs = require("node:fs");

const API = "https://www.arbeitnow.com/api/job-board-api";
const MAX_PAGES = 8;
const MIN_SAMPLE = 10;
const OUTPUT = "job-trends-report.md";
const ISSUES_OUTPUT = "challenge-issues.json";
const MAX_ISSUES = 3;

const TITLE_MATCH =
  /\b(qa|sdet|qe|tester|test automation|software test|test engineer|quality assurance|quality engineer|testautomatisierung|softwaretest)\b/i;
const TITLE_EXCLUDE =
  /\b(flight|vehicle|fahrzeug|material|hardware|supply chain|laboratory|labor|food|lebensmittel|pharma|welding)\b/i;

// skill -> [pattern, challenge idea]
const SKILLS = {
  "Playwright": [/\bplaywright\b/, "Write Playwright tests for the helpdesk UI"],
  "Selenium": [/\bselenium\b/, "Automate the login and ticket flows with Selenium"],
  "Cypress": [/\bcypress\b/, "Write Cypress tests for ticket creation"],
  "API testing": [/\bapi[- ]?(test|testing|tests)\b|\brest(ful)?\b|\bpostman\b/, "Test the REST API: status codes, validation and permissions"],
  "CI/CD": [/\bci\/cd\b|\bjenkins\b|\bgithub actions\b|\bgitlab ci\b|\bazure devops\b/, "Add automated tests to the pull request checks"],
  "Python": [/\bpython\b/, "Write API tests in Python"],
  "Java": [/\bjava\b(?!script)/, "Write API tests in Java"],
  "JavaScript/TypeScript": [/\bjavascript\b|\btypescript\b/, "Write tests in TypeScript"],
  "SQL / databases": [/\bsql\b|\bdatabase/, "Check that ticket data stays consistent: IDs, counts and statuses"],
  "Docker": [/\bdocker\b|\bkubernetes\b|\bk8s\b/, "Run the app and tests in containers"],
  "Performance testing": [/\bjmeter\b|\bk6\b|\bgatling\b|\bperformance test|\bload test/, "Load test the ticket search with a large data set"],
  "Accessibility": [/\baccessibility\b|\bwcag\b|\ba11y\b/, "Run an accessibility audit with keyboard and a screen reader"],
  "Security testing": [/\bsecurity test|\bpenetration\b|\bowasp\b/, "Test roles, permissions and input handling in a safe sandbox"],
  "Mobile testing": [/\bappium\b|\bmobile test|\bandroid\b|\bios\b/, "Test the app on mobile screen sizes"],
  "BDD / Cucumber": [/\bcucumber\b|\bbdd\b|\bgherkin\b/, "Turn spec rules into Gherkin scenarios"],
  "Test strategy / ISTQB": [/\bistqb\b|\btest strateg|\btest plan|\btest concept\b/, "Write a test plan from the spec"],
  "Agile / Scrum": [/\bagile\b|\bscrum\b|\bkanban\b/, "Join a mini sprint: triage, test and report"],
  "AI / LLM in testing": [/\bartificial intelligence\b|\bgenerative\b|\bllm\b|\bcopilot\b|\bai[- ](assisted|driven|powered|tools?)\b/, "Compare AI agents on drafting test cases"],
};

function stripHtml(text) {
  return String(text || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .toLowerCase();
}

async function fetchPostings() {
  const all = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const res = await fetch(`${API}?page=${page}`, { signal: AbortSignal.timeout(30000) });
    if (!res.ok) throw new Error(`Arbeitnow returned HTTP ${res.status} on page ${page}`);
    const json = await res.json();
    all.push(...(json.data || []));
    if (!json.links || !json.links.next) break;
    await new Promise((r) => setTimeout(r, 1000));
  }
  return all;
}

function analyze(postings) {
  const qa = postings.filter((p) => TITLE_MATCH.test(p.title || "") && !TITLE_EXCLUDE.test(p.title || ""));
  const rows = Object.entries(SKILLS).map(([skill, [pattern, idea]]) => {
    const count = qa.filter((p) => pattern.test(stripHtml(p.description))).length;
    return { skill, count, idea };
  });
  rows.sort((a, b) => b.count - a.count || a.skill.localeCompare(b.skill));
  return { scanned: postings.length, qaCount: qa.length, rows };
}

function buildReport({ scanned, qaCount, rows }, date) {
  const pct = (n) => (qaCount ? Math.round((n / qaCount) * 100) : 0);
  const seen = rows.filter((r) => r.count > 0);
  const lines = [];
  lines.push(`# QA job market skills report: ${date.slice(0, 7)}`);
  lines.push("");
  lines.push("_Drafted automatically from public job postings. Admins decide which ideas to build._");
  lines.push("");
  lines.push(`Scanned **${scanned}** postings and found **${qaCount}** that look like software QA or testing roles.`);
  if (qaCount < MIN_SAMPLE) {
    lines.push("");
    lines.push(`> ⚠️ The sample is small (under ${MIN_SAMPLE}). Treat these numbers as a rough hint, not a trend.`);
  }
  lines.push("");
  lines.push("## Skills mentioned");
  lines.push("");
  lines.push("| Skill | Postings | Share |");
  lines.push("|---|---|---|");
  for (const r of seen) lines.push(`| ${r.skill} | ${r.count} | ${pct(r.count)}% |`);
  if (!seen.length) lines.push("| (none found) | 0 | 0% |");
  lines.push("");
  lines.push("## Challenge ideas");
  lines.push("");
  lines.push("Tick an idea to approve it. An admin then writes the challenge, with a human reviewer.");
  lines.push("");
  for (const r of seen.slice(0, 5)) lines.push(`- [ ] **${r.skill}** (${r.count} postings): ${r.idea}`);
  if (!seen.length) lines.push("- No ideas this month.");
  lines.push("");
  lines.push("## How this was made");
  lines.push("");
  lines.push("- Source: [Arbeitnow](https://www.arbeitnow.com) job board API. Mostly jobs in Germany and Europe.");
  lines.push("- Postings are filtered by title, then matched against a fixed keyword list. No AI was used.");
  lines.push("- Only counts are shown. No posting text, company names or links are copied.");
  lines.push("- Limits: one job board, keyword matching misses synonyms, and the sample is small.");
  const repo = process.env.GITHUB_REPOSITORY || "qaqc-helpdesk/agentic-qaqchelpdesk";
  lines.push(`- The script is [\`scripts/job-trends.js\`](https://github.com/${repo}/blob/main/scripts/job-trends.js).`);
  lines.push("");
  return lines.join("\n");
}

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// One issue per top skill, so volunteers can pick the idea they like.
// Only counts and our own fixed text are used. Nothing comes from posting text.
function buildIssues({ qaCount, rows }, date) {
  const month = date.slice(0, 7);
  return rows
    .filter((r) => r.count > 0)
    .slice(0, MAX_ISSUES)
    .map((r) => {
      const share = qaCount ? Math.round((r.count / qaCount) * 100) : 0;
      const slug = slugify(r.skill);
      const body = [
        "## Why this challenge",
        "",
        `${r.count} of ${qaCount} recent software QA job postings (${share}%) mention **${r.skill}**.`,
        "This is an aggregate count from public postings. See the monthly job market report for how it was made.",
        "",
        "## The idea",
        "",
        `${r.idea}.`,
        "",
        "## Pick how you want to help",
        "",
        "**Option A: write the challenge** (docs track)",
        "",
        `1. Copy the layout of \`docs/challenge-01-login-tickets.md\` to \`docs/challenge-${slug}.md\`.`,
        "2. Use the spec in `docs/SPEC.md` as the test oracle. Pick the sections that fit the idea.",
        "3. Add a goal, steps, an example agent prompt, what to submit and a definition of done.",
        "4. Do not say what is wrong with the app. Testers must find that themselves.",
        "",
        "**Option B: try it as a tester, with an agent** (QA track)",
        "",
        "1. Open the app in Codespaces and give your AI agent the relevant spec sections.",
        "2. Ask it to draft tests for the idea above, then validate them against the spec.",
        "3. Report each real bug as a separate issue.",
        `4. Open a PR adding \`challenges/ideas/${slug}/<your-github-username>.md\` with your tests and an agent review: what the agent got right, wrong and missed.`,
        "",
        "## Definition of done",
        "",
        "- [ ] Based on the spec, not on how the app currently behaves",
        "- [ ] A QA reviewer validated any AI-generated content",
        "- [ ] `npm run lint` passes and the PR checklist is complete",
        "",
        "Comment to claim this, then wait to be assigned. Maintainers may close ideas we decide not to pursue.",
        "",
        `_Drafted automatically on ${date.slice(0, 10)}. A human reviews the result._`,
      ].join("\n");
      return { title: `Challenge idea: ${r.skill} (${month})`, body };
    });
}

async function main() {
  const postings = await fetchPostings();
  const now = new Date().toISOString();
  const result = analyze(postings);
  const report = buildReport(result, now);
  const issues = result.qaCount >= MIN_SAMPLE ? buildIssues(result, now) : [];
  if (process.argv.includes("--print")) {
    console.log(report);
    console.log(`\n--- ${issues.length} challenge issues would be created:`);
    for (const i of issues) console.log(`- ${i.title}`);
  } else {
    fs.writeFileSync(OUTPUT, report);
    fs.writeFileSync(ISSUES_OUTPUT, JSON.stringify(issues, null, 2));
    console.log(`Wrote ${OUTPUT} and ${ISSUES_OUTPUT} (${issues.length} issues)`);
  }
}

if (require.main === module) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}

module.exports = { analyze, buildReport, buildIssues, TITLE_MATCH, TITLE_EXCLUDE };
