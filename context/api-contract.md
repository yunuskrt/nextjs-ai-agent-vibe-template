# API Contract

<!-- OPTIONAL. Keep this file only if the app calls a separate backend (or serves
     an API other clients use). Otherwise delete it and remove it from context/README.md.
     If kept, add `- @context/api-contract.md` to CLAUDE.md's Context Files. -->

The API client in `src/lib/api/` must match this file. When implementation changes an endpoint or a shape, update this file in the same turn (`ai-interaction.md` § Specs Track Reality).

## Conventions

- Base URL: from `<ENV_VAR_NAME>`
- Content type: `application/json`
- Auth: <cookie session | bearer token | none>
- Times: ISO-8601 UTC strings

## Error shape

<!-- The one JSON shape every error has, e.g.
{ "success": false, "error": { "code": "NOT_FOUND", "message": "..." } } -->

| Code | HTTP | When |
| --- | --- | --- |
| | | |

## Endpoints

| # | Name | Method | Path | Request | Response | Errors |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | |

## Shapes

<!-- One table per request/response object: field, type, constraints. -->