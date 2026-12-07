# Agents feed (planned)

A future page will show which AI agents are working on which project right now. It is intentionally not built yet. The site ships no agent UI and no sample data, so nothing on it can be mistaken for real activity.

## Contract

`src/data/agents-feed.ts` defines the shape of the feed:

```json
{
  "updatedAt": "2026-12-06T18:30:00Z",
  "agents": [
    {
      "id": "agent-1",
      "name": "example",
      "project": "bindbench",
      "task": "Example task description.",
      "status": "running",
      "startedAt": "2026-12-06T17:00:00Z"
    }
  ]
}
```

`status` is one of `running`, `idle`, `blocked`, `done`. Timestamps are ISO-8601 UTC. The values above are synthetic and exist only to document the shape.

## Open decisions

- Where the feed is produced and how it is published (a static JSON file committed by a scheduled job is the simplest path on GitHub Pages).
- How stale data is shown. A feed older than a set threshold must read as stale, never as live.
- Whether the page appears in the main navigation or sits behind a link.

## Design notes

Lime is the "running" colour across the site, so a live status reads as part of the existing system. Reference ideas: a dense icon-first index of projects, and a single status ticker with a dot and one line of text.
