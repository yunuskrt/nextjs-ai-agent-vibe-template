# Test Action

1. Read current-feature.md to understand what was implemented
2. Identify the utilities, hooks, services and Server Actions added or modified for this feature
3. Check whether tests already exist for them (`*.test.ts` next to the file)
4. For code without tests that has testable logic, write unit tests:
   - Vitest, colocated as `<file>.test.ts`
   - Focus on `src/lib/`, hooks and Server Actions, not components or pages
   - Happy path, error cases and boundaries; no network and no real database
   - Do not write tests just to write them. Use your best judgement
5. Run `npm test` and fix failures
6. Report which functions are covered, and what is deliberately left untested and why