---
name: ai
description: Agent engineering tasks - add a tool, change the system prompt, or run the eval cases against the real model
argument-hint: tool <name> [what it does]|prompt [change]|eval [case-id…]
---

# Agent Workflow

Changes the agent the way `context/coding-standards.md` § Agent says, and keeps `context/agent-spec.md` and `context/evals.md` in step with the code.

## Working Files

- `src/lib/agent/` - the agent: tools, prompts, config, loop, providers
- @context/agent-spec.md - the agent as built: prompt versions, tools, limits, guardrails
- `context/evals.md` - eval cases, read by `eval`
- `context/docs/agent-loop.md` - how the loop and the providers work

## Task

Execute the requested action: $ARGUMENTS

| Action          | Description                                                                          |
| --------------- | ------------------------------------------------------------------------------------ |
| `tool <name>`   | Add a tool: file, schema, test, registration, agent-spec row, eval case              |
| `prompt`        | Change the system prompt: propose, approve, bump the version, record it              |
| `eval [ids]`    | Run eval cases against the running app and the real model; report, change nothing    |

See [actions/](actions/) for detailed instructions.

These actions run inside the normal workflow: inside `/feature start` for a planned change, or on a `fix/` branch for a fix. They never commit.

If no action is provided, explain the available options.