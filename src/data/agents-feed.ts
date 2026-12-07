/**
 * Contract for the future "agents" showcase: which AI agents are working on
 * which project right now. Types only. Nothing imports this yet, and the site
 * ships no agent UI and no sample data until a real feed exists.
 * See docs/AGENTS-FEED.md.
 */
export type AgentStatus = "running" | "idle" | "blocked" | "done";

export interface AgentEntry {
  id: string;
  name: string;
  /** Project slug, matching an entry in the work section. */
  project: string;
  /** One short sentence describing the current task. */
  task: string;
  status: AgentStatus;
  /** ISO-8601 UTC timestamp. */
  startedAt: string;
}

export interface AgentsFeed {
  /** ISO-8601 UTC timestamp of the last publish. */
  updatedAt: string;
  agents: AgentEntry[];
}
