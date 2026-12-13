# AI Interaction Guidelines

## Communication

- Be concise and direct
- Explain non-obvious decisions briefly
- Ask before large refactors or architectural changes
- Don't add features not in the project spec
- Never delete files without clarification
- When a decision is unclear, ask with `AskUserQuestion`, recommended option first

## Workflow

This is the common workflow for every feature and fix:

1. **Document** - Document the feature in @context/current-feature.md
2. **Branch** - Create a new branch for the feature or fix
3. **Implement** - Implement the feature or fix described in @context/current-feature.md
4. **Test** - Verify it actually works, then run the checks and fix any errors:
   - Open the affected pages in the browser (Playwright MCP): the happy path, empty, loading and error states, and the console free of errors
   - Unit tests for new logic (`/feature test`)
   - `npm run check` (lint, typecheck, format check, tests, build)
5. **Iterate** - Iterate and change things if needed
6. **Commit** - Only after `npm run check` passes and everything works
7. **Merge** - Merge to main
8. **Delete Branch** - Delete the branch after merge
9. **Review** - Review AI-generated code periodically and on demand
10. Mark as completed in @context/current-feature.md and add to History

Do NOT commit without permission or while `npm run check` fails. If it fails, fix the issues first.

### Specs Track Reality

A spec is a record of what was built, not only a plan for it. **Whenever implementation, review or testing departs from the spec, update the spec file in `context/features/` or `context/fixes/` — and `current-feature.md` while it holds that spec — in the same turn the deviation is made.** Never leave the spec describing something that was not built.

This covers:

- A goal implemented differently than written, or solved by a different mechanism
- A goal dropped, deferred to a later phase, or added because the phase was unbuildable without it
- A dependency, version or tool swapped for another, and why
- A tuned value the spec asked to have recorded — thresholds, timings, limits
- A constraint that turned out to conflict with another, and which one won

Record it as a short bullet under `## Notes`, headed **Deviations recorded during implementation**, naming what changed and the reason in one line. A deviation is not a failure — an unrecorded one is, because the next phase reads the spec and not the diff.

Do not rewrite the original goals to match what happened. The goal stays as written and the deviation sits beside it, so the gap between intent and outcome stays visible.

### Open Questions

A spec's `## Open Questions` are answered by the developer before `/feature start`. If one is still open at start, stop and ask; don't pick an answer silently.

## Branching

Create a new branch for every feature or fix: **feature/[name]** for specs in `context/features/` and inline features, **fix/[name]** for specs in `context/fixes/`. Ask to delete the branch once merged.

## Commits

- Ask before committing (don't auto-commit)
- Use conventional commit messages (feat:, fix:, chore:, test:, docs:, refactor:)
- Keep commits focused (one feature or fix per commit)
- Never put "Generated with Claude" or a "Co-authored-by: Claude" line in a commit message

## When Stuck

- If something isn't working after 2-3 attempts, stop and explain the issue
- Don't keep trying random fixes
- Ask for clarification if requirements are unclear

## Code Changes

- Make minimal changes to accomplish the task
- Don't refactor unrelated code unless asked
- Don't add "nice to have" features
- Preserve existing patterns in the codebase
- Before writing Next.js code, read the relevant guide in `node_modules/next/dist/docs/` (see `AGENTS.md`). For other libraries, look up the API with Context7; don't rely on memory for version-specific APIs
- Provider SDKs (`@google/genai`, `openai`, `@anthropic-ai/sdk`) change often: look up every request field, event and type with Context7 or the SDK's types in `node_modules/` before using it. Never take a model id from memory: check the provider's model list
- A change to the system prompt, a tool or a limit also updates `context/agent-spec.md`, and `context/evals.md` when behaviour changes, in the same turn

## Code Review

Review AI-generated code periodically, especially for:

- Security (auth checks, input validation, secrets reaching the client bundle)
- Agent safety (tool arguments validated and authorized, tool output treated as data, limits in place, no provider error reaching the browser)
- Performance (unnecessary client components, re-renders, waterfalls, large imports)
- Logic errors (edge cases, empty and error states)
- Patterns (matches the existing codebase and `coding-standards.md`?)