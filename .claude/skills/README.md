# Skills

Custom Claude Code skills (slash commands) for this repo. Each skill has its own folder with a `SKILL.md`; multi-action skills keep one file per action in `actions/`.

- `feature/` - The workflow for one feature or fix: load, start, test, review, manual, explain, complete
- `todo/` - Tracks build phases in `context/todo.md`: current phase, writing phase specs, remaining work, marking done, reordering
- `ai/` - Agent engineering: add a tool, change the system prompt, run the eval cases against the real model
- `research/` - Turns a research prompt in `context/research/` into documentation in `context/docs/`
- `cleanup/` - Housekeeping report (`check`) and approved fixes (`run`)