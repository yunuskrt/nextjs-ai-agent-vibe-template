# Load Action

1. Check $ARGUMENTS (after "load"):
   - If it looks like a filename (single word, no spaces): look for `context/features/{name}.md` OR `context/fixes/{name}.md`
   - If it's multiple words: use it as an inline feature description and generate goals
   - If empty: error - "load requires a spec filename or a feature description"

2. If current-feature.md already holds a feature that isn't Complete, say so and ask before replacing it

3. Update current-feature.md:
   - Update the H1 heading to include the feature name (e.g., `# Current Feature: Add Navbar`)
   - Write goals as bullet points under ## Goals
   - Write the spec's other sections (Notes, Open Questions, Out of Scope, Verification, References) under ## Notes
   - Set Status to "Not Started"

4. Confirm the spec is loaded, show the feature summary, and list any Open Questions still unanswered