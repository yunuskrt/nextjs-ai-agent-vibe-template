# Prompt Action

Changes the system prompt in `src/lib/agent/prompts/system-prompt.ts`. Usage: `/ai prompt [the change wanted]`.

1. Read the current `SYSTEM_PROMPT`, `context/agent-spec.md` (§ System Prompt, § Tools, § Guardrails), `context/coding-standards.md` § Agent › Prompts and `context/evals.md`
2. If no change was described, review the prompt instead: list numbered problems (contradictions, rules a tool description should hold, missing guardrails from agent-spec, Format rules that don't match the UI) and stop
3. Write the proposed prompt and show it as a diff against the current one, with one line per change saying why. Keep the sections Role, Rules and Format. No secrets, user data or per-request values
4. List the eval cases the change could affect, and any new case it needs
5. Ask for approval. Change nothing before it
6. Once approved:
   - Update `SYSTEM_PROMPT` and add 1 to `SYSTEM_PROMPT_VERSION`
   - Add a row to `context/agent-spec.md` § System Prompt: version, today's date, the change, why
   - Add or update the cases in `context/evals.md`
7. Run `npm run format` and `npm test`, then suggest `/ai eval` for the affected cases