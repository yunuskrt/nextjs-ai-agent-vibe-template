# Agent Loop and Providers

Reference for anyone changing `src/lib/agent/`. The rules for writing agent code are in `context/coding-standards.md` § Agent; this file explains why they exist.

## What an agent is

A plain LLM call is text in, text out. An agent is an LLM in a **loop** with **tools**:

| Part | What it is | Who owns it |
| --- | --- | --- |
| Model | Reasons and decides the next action | The provider |
| Tools | Functions with a name, a description and an argument schema | This repo (`tools/`) |
| Loop | Calls the model, runs the tools it asks for, sends the results back, repeats | This repo (`loop.ts`) |

The model never runs code. It asks for a tool call, for example `get_current_time` with `time_zone: "Europe/Istanbul"`. The server decides whether to run it, runs it, and sends the result back. The model then asks for another tool or writes the answer.

## One request, end to end

```text
Browser (ChatPanel + useAgentChat)
  POST /api/chat { messages }               the visible history only
Route (src/app/api/chat/route.ts)
  parseChatRequest                          Zod, limits, history must end with the user
  getAgentConfig → loadAdapter(provider)    only the chosen SDK is loaded
  runAgent(adapter, runTool, emit)          the loop
    adapter.step       → streams text, returns tool calls
    runTool            → validated, errors become results
    adapter.addToolResults
    … until no tool call, or maxSteps
  NDJSON events back: text · tool · done · error
Browser
  readEvents → appends text, shows "Running tool: …"
```

## The rules that matter

- **Resend everything on each step.** The APIs are stateless: system prompt, the full history and the tool definitions go with every request. "Registering" a tool means sending its definition every time.
- **Append the model's full turn, not only its text.** Models attach hidden state the next step needs: Gemini thought signatures, OpenAI reasoning items, Anthropic thinking blocks. Dropping them breaks or degrades tool calling.
- **Tool arguments are untrusted input.** Validate them against the schema before running the tool, and authorize the action.
- **Return errors as results.** The model reads the error and can recover; a thrown error ends the whole answer.
- **Match each result to its call id,** and send all results of one step together: the model may ask for several tools at once.
- **Cap the steps.** `AGENT_LIMITS.maxSteps` stops a model that keeps calling tools.

## How this repo splits the work

`loop.ts` holds the loop once. Each provider file is an adapter with two functions:

- `step(onText, signal)` sends the conversation, streams text through `onText`, appends the model's full turn to its own history and returns the tool calls (`[]` ends the loop).
- `addToolResults(results)` appends the results in that provider's format.

The adapter keeps the history in the provider's own message shape, so nothing provider-specific leaks into the loop, the tools or the route. The scripted adapter in `testing/` implements the same two functions with canned replies, which is how the loop is unit tested without a model.

## Provider differences

| | Gemini | OpenAI | Anthropic |
| --- | --- | --- | --- |
| SDK | `@google/genai` | `openai` (Responses API) | `@anthropic-ai/sdk` |
| Key variable | `GEMINI_API_KEY` | `OPENAI_API_KEY` | `ANTHROPIC_API_KEY` |
| System prompt goes in | `config.systemInstruction` | `instructions` | `system` |
| Tool definition | `functionDeclarations[].parametersJsonSchema` | `{ type: 'function', parameters, strict: true }` | `input_schema` |
| A tool call arrives as | `functionCall` part | `function_call` item (arguments are a JSON **string**) | `tool_use` block |
| A result goes back as | `functionResponse` parts in one `user` turn | one `function_call_output` item per call | `tool_result` blocks in one `user` message |
| Hidden state to keep | thought signatures (in the parts) | reasoning items (`include: ['reasoning.encrypted_content']`, because `store: false`) | thinking blocks (in `content`) |
| Assistant role name | `model` | `assistant` | `assistant` |

OpenAI's strict mode requires every schema field to be required, which is why the tool rules say so for every provider.

## Pitfalls

| Symptom | Cause / fix |
| --- | --- |
| 401, or "Something went wrong." right away | Missing or wrong key. The real error is in the `next dev` terminal. Restart after editing `.env.local`. |
| 401 in the app, but the same key works with `curl` | The dev server reads another key. Print what Next.js loads: `node -e 'require("@next/env").loadEnvConfig(".", true, {info(){},error(){}}); const k = process.env.OPENAI_API_KEY ?? ""; console.log(k.length, k.slice(-4))'` (use the chosen provider's variable), compare, then stop `npm run dev`, `rm -rf .next` and start again. |
| OpenAI 429 "insufficient quota" | Add credits; a ChatGPT subscription doesn't include API usage. |
| Gemini 429 | Free-tier rate limit. Wait, or enable billing. |
| Tool calling fails on the second step | The model's full turn was not appended (hidden state lost). |
| OpenAI "item not found" for a reasoning item | `store: false` without `include: ['reasoning.encrypted_content']`. |
| Anthropic 400: `tool_use` without `tool_result` | Every tool call id needs a matching result in the next message. |
| Build error about `server-only` | A client component imports agent code. The browser may import only `types.ts` and `ndjson.ts`. |
| Build error: `runtime` not compatible with `cacheComponents` | Don't export `runtime` from a route. |

## Further reading

Use Context7 for the installed SDK versions. The provider docs:

- Gemini: https://ai.google.dev/gemini-api/docs/function-calling
- OpenAI: https://developers.openai.com/api/docs/guides/function-calling
- Anthropic: https://platform.claude.com/docs