# Review Action

1. Read current-feature.md to understand the goals
2. Review all code changes made for this feature (`git diff main`)
3. Check for:
   - ✅ Goals met
   - ❌ Goals missing or incomplete
   - ⚠️ Code quality issues or bugs, against `context/coding-standards.md`
   - 🔒 Client/server boundary: no secret or server-only module reachable from client code; `'use client'` only where needed
   - 🤖 Agent: tools follow `coding-standards.md` § Agent (descriptions, schemas, errors as results, authorization); model ids only in `config.ts`; limits in `AGENT_LIMITS`; `agent-spec.md` and `evals.md` match the code
   - 🧪 Tests: logic added in this feature has tests
   - 🚫 Scope creep (code beyond the goals)
   - 📝 Deviations: every departure from the spec is recorded under Notes
4. For UI work, open the touched pages with Playwright MCP and check the console for errors
5. Run `npm run check` and report the result
6. Final verdict: Ready to complete, or needs changes (numbered)