# Manual Action

Writes a step-by-step manual-testing guide for a feature, or runs one and reports the results.

| Usage | Does |
| --- | --- |
| `/feature manual` | Writes the guide for the feature in current-feature.md |
| `/feature manual <spec> [<spec>…]` | Writes one guide for the named specs in `context/features/` or `context/fixes/` |
| `/feature manual run [<file>]` | Follows a guide and reports. Default: the current feature's guide |

## File name

`context/docs/<id>-manual-testing.md`, where `<id>` is:

- the phase id from the spec's H1, lowercased: `Phase 07` → `phase-07`, `Phase 07a` → `phase-07a`
- for a fix: `fix-<kebab-name>`
- for several specs: their ids joined in build order: `phase-07-phase-08`

If the file exists, show what would change and ask before overwriting.

## Writing a guide

1. **Find the scope.** Read current-feature.md, or the named specs: Goals, Notes, deviations and Out of Scope. With no feature loaded and no spec named, error: "Load a feature or name a spec: /feature manual <spec>".
2. **Verify before you write.** Every expected output comes from the code or a live run, never from memory: the diff (`git diff main`), the copy and error messages it touches, the env mode in `.env.local`, known test data, and any dev-only switches.
3. **Choose the method** for each goal: browser clicks, DevTools Network checks, `curl`, a database query. Prefer the cheapest path that proves the goal end to end.
4. **Ask before writing** (with `AskUserQuestion`, recommended option first) when a goal has no clean manual path or a costly one: a state that is hard to reach, a step that would restart or reconfigure the developer's servers.
5. **Never ask the developer to edit code.** Changing an env setting is fine if the guide restores it in its clean-up part.
6. **Write it for the developer,** short:
   - **Header:** `# Manual Testing — <ID> <Title>`, then "Follow it top to bottom. Each step says what to do and what you should see. If anything differs, stop and report the step number with what you saw." Then **You need** and a time estimate.
   - **Part 0 — Setup:** env checks, a clean browser profile (Incognito), DevTools filters, and what to write down for clean-up.
   - **Parts** ordered so each builds the state the next needs. Steps numbered `N.M`: the action, then **Expect:** bullets with the exact copy, requests and status codes.
   - **Tables** for anything looked up: test data, expected rows, URLs.
   - **Clean-up:** delete only the test data, in a safe order, and restore every setting the guide changed.
   - **Troubleshooting:** a table from what you see to the likely cause.
7. **Build in the common traps:** closing the last Incognito window deletes its cookies; cookies on `localhost` are shared across ports; dev-only behaviour is absent from a production build; in-memory data is lost on a server restart.
8. **Check it**, but don't commit: `/feature complete` includes it.
9. **Report:** a "Written for:" line, the file path, a table of its parts, and every setting change or restart it asks for.

## Running a guide (`run`)

1. **Read the whole guide.** Don't edit it during the run; a wrong step is a finding.
2. **List the steps you can't follow as written,** then ask once with `AskUserQuestion` before starting, offering an equivalent or a skip for each. Never restart or reconfigure the developer's servers without asking.
3. **Run it in order:** browser steps with Playwright MCP (a fresh context for Incognito), terminal steps with Bash. Record the actual text, requests and status codes per step.
4. **Clean up:** look at rows before deleting and delete only what the run created; restore settings; stop any server you started; close the browser.
5. **Report:** a table (Step, Result ✅ ❌ ⏭, What I saw), then the findings (bugs, wrong or unclear steps, observations) each with a suggested fix. Don't fix anything without being asked.