# Challenge 01: Find Bugs in Ticket Creation and Login

**Level:** Beginner · **Time:** 1–2 hours · **Track:** QA

## Goal

Use an AI agent to generate test cases for **login** and **ticket creation**,
validate them against the [spec](SPEC.md), and report the real bugs you find.

## Steps

1. Run the app (see the [README](../README.md#the-day-1-user-journey)).
2. Give your agent the spec sections for **Authentication** and **Creating a
   ticket**. Example prompt:

   ```text
   You are a senior QA engineer. Based on the specification below, generate
   boundary-value and negative test cases for login and ticket creation.
   For each test case, give: ID, title, steps, test data, expected result.

   <paste spec sections here>
   ```

3. **Validate the agent's output.** Remove test cases that are wrong, duplicated
   or not based on the spec. Add important cases the agent missed.
4. Run the test cases manually, with an API tool, or as automated tests.
5. For each real bug, open a GitHub issue using the **Bug report** template.
6. Submit a PR that adds your test cases to `challenges/01-login-tickets/<your-github-username>.md`.

## What to Submit

- Your final test case list, with each test marked pass or fail.
- An **eval record** (see [Evals](evals.md)):
  - How many test cases did the agent produce, and how many did you keep?
  - How many real bugs did you find, and how many false alarms?
  - Which tool and model did you use, and roughly what did it cost?
  - What did the agent get wrong, invent or miss?
- Links to the bug issues you opened.

## Definition of Done

- [ ] Test cases are based on the spec, not on how the app currently behaves.
- [ ] Every reported bug has clear steps to reproduce and expected vs. actual results.
- [ ] Your PR says if an AI agent helped. A maintainer adds the `agent-drafted` label.
- [ ] A QA reviewer has validated your submission.

## Tip

The agent doesn't know what the app actually does. It only knows what you give
it. Your job is to decide whether its tests are meaningful.
