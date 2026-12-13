---
name: cleanup
description: Clean up project housekeeping tasks (add "run" to execute fixes)
argument-hint: check|run
---

Review the codebase for cleanup tasks:

1. Make sure the History in @context/current-feature.md is in order from oldest to newest and every line is at most 75 characters
2. Find long comments (more than one line or 75 characters) and comments that only narrate the code
3. Find unnecessary `console.log` statements in src/
4. Find unused imports, exports and files
5. Check for stale TODO comments
6. Find `'use client'` directives on files that don't need them
7. Check that context files match the project: versions in `coding-standards.md` § Stack, commands in `CLAUDE.md` and `README.md`, the files listed in `context/README.md`, endpoints in `api-contract.md` (if it exists)
8. Check that every env var the code reads is documented in `.env.example`, and every documented one is still read. If something is missing, tell me
9. Find `@ts-ignore`, `@ts-expect-error` and `eslint-disable` comments that might be stale
10. Check the agent against `context/agent-spec.md`: every tool in `src/lib/agent/tools/index.ts` has a row and an eval case, `SYSTEM_PROMPT_VERSION` matches the last prompt row, the limits match `AGENT_LIMITS`, and no model id appears outside `src/lib/agent/config.ts`
11. Find provider SDK imports outside `src/lib/agent/providers/`

**Mode: $ARGUMENTS**

If no argument or the argument is "check":

- Only report findings, don't modify anything
- List what WOULD be cleaned up

If the argument is "run" or "fix":

- First, report all findings as numbered items
- Then ask: "Which items would you like me to fix? (enter numbers like 1,3,5 or 'all' or 'none')"
- Wait for the user's response before making any changes
- Only fix the items the user specifies
- Report what you changed