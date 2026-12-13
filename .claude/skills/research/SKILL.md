---
name: research
description: Run a research task to generate documentation
argument-hint: <prompt-name>
---

## Task

Execute research task: $ARGUMENTS

---

### Instructions

1. If no argument is provided, error: "Usage: /research <prompt-name>"
2. Look for the prompt file at `context/research/{$ARGUMENTS}.md`
3. If not found, error: "Prompt file not found at context/research/{$ARGUMENTS}.md"
4. Read the prompt file, which should contain:
   - **Output**: Where to write results (e.g., `context/docs/auth-options.md`)
   - **Research**: What to investigate
   - **Include**: Specific details to capture
   - **Sources**: What files and tools to use
5. Execute the research using appropriate tools:
   - Read files (routes, components, `lib/` modules, schemas, `package.json`)
   - Read the Next.js docs in `node_modules/next/dist/docs/`; look up other libraries with Context7; use web search for comparisons
   - Search the codebase for patterns
6. Write findings to the specified output location: decisions with a recommendation and reasoning first, then the design, then open questions, then sources
7. Summarize what was discovered

---

### Rules

- This command produces DOCUMENTATION only
- Do NOT modify source code files
- Do NOT create branches or commits
- Output goes to `context/docs/` unless otherwise specified
- Use subagents for thorough exploration if needed