# Custom Subagents

Read-only Claude Code subagents for code analysis and review. They report; they never edit. Approve numbered findings and the fixes are made in the main session or through a spec in `context/fixes/`.

- `code-scanner.md` - Scans for security, performance and code quality issues
- `refactor-scanner.md` - Finds duplicated logic that can be extracted into shared helpers
- `convention-auditor.md` - Audits the house conventions in `context/coding-standards.md` and proposes batches
- `agent-reviewer.md` - Reviews the AI agent: system prompt, tools, limits, provider adapters, boundary and agent safety
- `ui-reviewer.md` - Reviews pages in a Playwright browser for visual, responsive and accessibility issues