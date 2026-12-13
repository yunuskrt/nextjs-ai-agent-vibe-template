# Test Action

1. Read current-feature.md to understand what was implemented
2. Identify the utilities, hooks, services, Server Actions, agent tools and agent loop changes added or modified for this feature
3. Check whether tests already exist for them (`*.test.ts` next to the file)
4. For code without tests that has testable logic, write unit tests:
   - Vitest, colocated as `<file>.test.ts`
   - Focus on `src/lib/`, hooks and Server Actions, not components or pages
   - Happy path, error cases and boundaries; no network, no real database and no real model
   - Agent loop or adapter behaviour: drive it with the scripted adapter in `src/lib/agent/testing/`
   - Agent tools: valid arguments, invalid arguments, a failing data source
   - Do not write tests just to write them. Use your best judgement
5. Run `npm test` and fix failures
6. Report which functions are covered, and what is deliberately left untested and why
7. If the feature changed the prompt or a tool, name the eval cases in `context/evals.md` worth running with `/ai eval`