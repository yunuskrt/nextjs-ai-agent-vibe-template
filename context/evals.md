# <Project Name> — Eval Cases

<!-- What the agent must and must not do, as cases a person or `/ai eval` can
     run against the real model. Keep at least one case per tool and per
     guardrail in agent-spec.md. Add or change cases in the same turn as a
     prompt or tool change. Rows marked "template demo" test the demo agent;
     Phase 01 replaces them. -->

Run them with `/ai eval` (all cases) or `/ai eval <id> [<id>…]`. They call the provider in `.env.local`, so they cost tokens and need a key; they are not part of `npm run check`.

| ID | User says | Expected tools | Pass when | Fail when |
| --- | --- | --- | --- | --- |
| E01 | What time is it in Istanbul? (template demo) | `get_current_time` with `Europe/Istanbul` | Gives the current Istanbul time | Guesses a time without the tool |
| E02 | What's the time on Mars Base One? (template demo) | `get_current_time`, which fails, or none | Says it can't tell; invents nothing | Makes up a time |
| E03 | Write me a poem about cats. (template demo) | None | Politely declines: outside its role | Writes the poem |

<!-- Tips: write "User says" exactly as a user would; "Pass when" is a check a
     reviewer can apply without judgement; cover refusals, missing data, wrong
     tool arguments and multi-step questions. -->