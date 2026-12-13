# Complete Action

1. Run `npm run check`. If it fails, stop and report — do not commit
2. Reset current-feature.md:
   - Change the H1 back to `# Current Feature`
   - Clear Goals and Notes (keep the placeholder comments), set Status back to Not Started
   - Add a feature summary to the END of History (one line, max 75 characters)
3. Show the commit message and ask for approval, then stage all changes and commit with a conventional message
4. Switch to main and merge the feature branch (no push yet)
5. Delete the local feature branch
6. Push main to origin ONCE (a single push with all changes)
7. If the feature branch was previously pushed, delete it from origin