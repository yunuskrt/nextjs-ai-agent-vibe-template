# Start Action

1. Read current-feature.md - verify Goals are populated
2. If empty, error: "Run /feature load first"
3. If an Open Question is still unanswered, stop and ask it with `AskUserQuestion` before writing code
4. Set Status to "In Progress"
5. Create and check out the branch (derive the name from the H1 heading): `fix/<name>` when the loaded spec lives in `context/fixes/`, otherwise `feature/<name>`
6. List the goals, then implement them one by one
7. Record every departure from the spec under Notes as it happens (`context/ai-interaction.md` § Specs Track Reality)