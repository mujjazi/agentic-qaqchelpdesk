const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { analyze, buildReport } = require("../../scripts/job-trends.js");

const postings = [
  { title: "Senior QA Engineer", description: "<p>Playwright, API testing and CI/CD. @everyone [click](http://evil.example)</p>", company_name: "SecretCorp GmbH" },
  { title: "Test Automation Engineer", description: "Cypress and Python. Scrum team.", company_name: "OtherCorp" },
  { title: "Software Developer", description: "Playwright experience", company_name: "DevCorp" },
  { title: "Flight Testing Engineer", description: "Playwright", company_name: "AirCorp" },
];

describe("job trends report", () => {
  it("keeps only software QA titles and excludes unrelated testing roles", () => {
    const result = analyze(postings);
    assert.equal(result.scanned, 4);
    assert.equal(result.qaCount, 2);
  });

  it("counts skills only from the QA postings", () => {
    const { rows } = analyze(postings);
    const count = (name) => rows.find((r) => r.skill === name).count;
    assert.equal(count("Playwright"), 1);
    assert.equal(count("Cypress"), 1);
    assert.equal(count("Selenium"), 0);
  });

  it("never copies posting text, company names or links into the report", () => {
    const report = buildReport(analyze(postings), "2026-12-01T00:00:00Z");
    for (const secret of ["SecretCorp", "OtherCorp", "@everyone", "evil.example", "click"]) {
      assert.ok(!report.includes(secret), `report leaked: ${secret}`);
    }
  });

  it("warns when the sample is small", () => {
    const report = buildReport(analyze(postings), "2026-12-01T00:00:00Z");
    assert.match(report, /sample is small/);
  });
});
