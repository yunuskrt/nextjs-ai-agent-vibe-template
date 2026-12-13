# <Project Name> — Agent Spec

<!-- Fill this file at initialization from the brief and project-overview.md.
     It describes the agent as built: update it in the same turn as any change
     to the prompt, a tool, a limit or a provider. Undecided items go to
     project-overview.md § Open Questions. Rows marked "template demo" describe
     the demo agent this repo ships with; Phase 01 replaces them. -->

## Job

<!-- What the agent does, for whom, and what a good answer looks like. Two or three lines. -->

## Provider and Model

| Setting | Value | Why |
| --- | --- | --- |
| Providers kept | gemini, openai, anthropic (template demo) | <!-- Phase 01 keeps the ones the project uses --> |
| Default provider | gemini (template demo) | Free tier for local work |
| Model | `DEFAULT_MODELS` in `src/lib/agent/config.ts` | <!-- quality, latency, price, context window --> |

## System Prompt

The prompt is `SYSTEM_PROMPT` in `src/lib/agent/prompts/system-prompt.ts`. One row per version, newest last:

| Version | Date | Change | Why |
| --- | --- | --- | --- |
| 1 | <date> | Template demo prompt: a date and time assistant that declines other requests | Starting point |

## Tools

| Tool | Returns | Use it when | Side effects | Confirmation | Auth |
| --- | --- | --- | --- | --- | --- |
| `get_current_time` | Date and time in a time zone (template demo) | The answer depends on today's date or the time | None | No | None |

<!-- One row per tool in src/lib/agent/tools/index.ts. "Side effects": None,
     or what it writes, sends or charges. "Confirmation": how the user approves
     it before it runs. "Auth": who may trigger it. -->

## Limits

| Limit | Value | Where |
| --- | --- | --- |
| Tool steps per request | 5 | `AGENT_LIMITS.maxSteps` |
| Messages per request | 30 | `AGENT_LIMITS.maxMessages` |
| Characters per message | 4000 | `AGENT_LIMITS.maxMessageChars` |
| Output tokens per step | 4096 | `AGENT_LIMITS.maxOutputTokens` |
| Request duration | 30 s | `maxDuration` in `src/app/api/chat/route.ts` |
| Rate limit | None (add before going public) | <!-- where it is enforced --> |
| Spending limit | <!-- per provider console --> | Provider console |

## Guardrails

<!-- What the agent must refuse; how it treats personal data; how tool output
     is kept from steering it (prompt injection); which actions need the user's
     confirmation, and how that confirmation works in the UI. -->

## State and Memory

Stateless (template default): the browser sends the visible history on every request; tool calls and results live only inside one request.

<!-- Change this if the project stores conversations or user memory, and say
     where and for how long. -->

## Observability

Errors are logged on the server with the `[agent]` prefix; the browser only sees a generic message.

<!-- What else is logged or traced (tokens, latency, tool calls), and where. -->