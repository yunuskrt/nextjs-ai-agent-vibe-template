# Tool Action

Adds one tool to the agent. Usage: `/ai tool <snake_case_name> [what it does]`.

1. If no name was given, error: "Usage: /ai tool <snake_case_name> [what it does]"
2. Read `context/coding-standards.md` § Agent › Tools, `context/agent-spec.md` and `src/lib/agent/tools/`. If a tool with that name exists, stop and say so
3. Settle the design before writing code. Ask with `AskUserQuestion` (recommended option first) about anything the spec doesn't answer:
   - What it returns, and when the model should call it
   - Its arguments: every field required; `""` or `"none"` for "no filter"
   - Where the data comes from, and the env vars that needs
   - Side effects. A tool that writes, sends, pays or deletes needs a confirmation step: stop and ask how the user approves it, and don't build it until a spec says
   - Who may trigger it (auth)
4. Create `src/lib/agent/tools/<kebab-name>.ts` with `defineTool`:
   - `import 'server-only'` first
   - `name`: snake_case, verb first
   - `description`: what it returns and when to use it, one or two sentences
   - `schema`: `z.object` with `.describe()` on every field
   - `execute`: authorize, call the data source, return small JSON with only what the model needs; throw on failure (it becomes an error result)
5. Add it to the `tools` list in `src/lib/agent/tools/index.ts`
6. Write `src/lib/agent/tools/<kebab-name>.test.ts`: valid arguments, invalid arguments, a failing data source. Mock the data source; no network
7. Add a row to `context/agent-spec.md` § Tools, and at least one case to `context/evals.md` that needs the tool, plus one where it must not be used if that is easy to confuse
8. Touch the system prompt only if the tool needs a rule that spans tools; then follow the `prompt` action
9. Run `npm run format` and `npm test`, then report: the files created or changed, the agent-spec row, the new eval case ids, and anything left for the developer (env vars, keys)