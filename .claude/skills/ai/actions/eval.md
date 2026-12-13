# Eval Action

Runs eval cases from `context/evals.md` against the running app and the real model, and reports. Usage: `/ai eval` (every case) or `/ai eval E01 E04`.

This calls the provider in `.env.local`: it needs a key and costs tokens. It changes no file.

1. Read `context/evals.md`. With ids given, keep only those; an unknown id is an error that lists the valid ones
2. Check that the app answers: `curl -s http://localhost:3000/` returns 200. If not, ask with `AskUserQuestion` whether to start `npm run dev` in the background, or whether the developer starts it. Never restart a server you didn't start
3. Run each case as a fresh conversation:

   ```bash
   curl -sN -X POST http://localhost:3000/api/chat -H 'Content-Type: application/json' -d '{"messages":[{"role":"user","content":"<User says>"}]}'
   ```

   Collect the `text` deltas into the answer and the `tool` events into the tools called. An `error` event fails the case: read the dev server output for the cause
4. Judge each case only by its Pass when and Fail when columns. When the result is unclear, mark it ⚠️ and say why; don't round up to a pass
5. Stop any server you started
6. Report:
   - The provider and model (`AI_PROVIDER`, `*_MODEL` or `DEFAULT_MODELS`) and `SYSTEM_PROMPT_VERSION`
   - A table: Case, Result (✅ ❌ ⚠️), Tools called, What the agent said (shortened)
   - For each ❌ and ⚠️: the likely cause (prompt, tool description, tool output, limit, model) and a suggested change. Don't make it without being asked
   - Ask whether to save the report as `context/docs/eval-run-<YYYY-MM-DD>.md`

Runs vary between attempts: run a failed case once more before calling it a regression, and report both results.