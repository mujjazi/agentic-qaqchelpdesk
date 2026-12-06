# Prompt Library

Share prompts that worked, or didn't, when you used an AI agent for testing.
Each prompt is its own file, so many people can add one at the same time.

## How to Add a Prompt

Create `prompts/<your-github-username>-<topic>.md`, for example
`prompts/sara-login-boundary-tests.md`, with these sections:

```markdown
# Short title

**Tool and model:** (for example Claude, ChatGPT, Gemini, Copilot)
**Task:** what you asked the agent to do

## Prompt

The exact prompt you used.

## What the agent got right

## What the agent got wrong, invented or missed

## What I'd change next time
```

Use the spec in `docs/SPEC.md` as your source of truth, and don't paste
secrets or private data into any AI tool.
