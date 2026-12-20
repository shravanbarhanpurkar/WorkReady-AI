# WorkReady AI

A local starter for turning incomplete work requests into execution-ready briefs.

## Run
Open index.html in a modern browser. No server, installation, or account is needed.

Choose Load example, fill in the missing details, and check readiness again to produce a brief. Copy it or select the text manually if clipboard access is unavailable.

This first milestone is rule-based, not an AI model or autonomous agent. It checks whether five fields are non-empty; it cannot judge quality, feasibility, or truth. Review each brief before use.

Request data is not saved or sent by this prototype. Reloading or clearing discards it; copying places the brief on the device clipboard.

Next: add a server-side model adapter for interpreting free-form requests and proposing targeted follow-ups, with explicit provider configuration and human review. Keep credentials out of the browser; add persistence, tests, and an audit trail before real team use.