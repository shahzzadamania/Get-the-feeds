# Agents

Sanitised snapshot of the Hermes agent profiles used by the app: **Nora, Maher, Sara, Adam, Ronnie, Aladdin**. Rishi is not included (replaced by Maher).

```
agents/
  manifest.json          list of agents and what was excluded
  <name>/
    agent.json           role in the plan, screens, skills, connections, secret NAMES, gaps, fixtures produced
    SOUL.md              the agent's identity prompt
    skills/<skill>/      every real skill (SKILL.md, references, scripts)
```

**Read [../docs/18-agents-skills-and-connections.md](../docs/18-agents-skills-and-connections.md) first.** It says where the live agents are, what each can and cannot do, and the gaps between the plan and the profiles.

Rules:
- These are **definitions**, not running agents. The deployed app plays saved responses from `fixtures/` and never calls an agent, Oriane or Higgsfield.
- **No secrets are in this folder** and none must be added. Only variable names appear (see `../.env.example`).
- The source of truth is each profile in Hermes (`~/.hermes/profiles/<name>/`). This copy can go stale; refresh it from there.
- Skill files are copied as found. Maher's references quote Oriane and Kling limits that are **not re-verified** here.
