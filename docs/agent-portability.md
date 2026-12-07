# Agent Portability (`docs/agent-portability.md`)

`indonesian-linguist` is packaged as a **single-skill, multi-agent distribution** inspired by [Ponytail](https://github.com/DietrichGebert/ponytail) and [bahasa-skills](https://github.com/alvinindra/bahasa-skills).

Regardless of which AI coding agent or CLI harness you use, `indonesian-linguist` exposes **one unified skill** (`/indonesian-linguist`) and **one always-on instruction file** (`AGENTS.md` on workspace/instruction-tier harnesses), while progressively loading specialized reference modules from [`skills/indonesian-linguist/references/`](../skills/indonesian-linguist/references/README.md) on demand.

---

## Supported Agent Adapters

| Host / Agent | Discovery Files Used | How It Works |
| --- | --- | --- |
| **Antigravity (IDE & `agy` CLI)** | `gemini-extension.json`, `plugin.json`, `skills/indonesian-linguist/SKILL.md` (`AGENTS.md` when in workspace) | Install via `agy plugin install https://github.com/m-ridha/indonesian-linguist` or `npx skills add m-ridha/indonesian-linguist` to expose `/indonesian-linguist`. (In a workspace checkout, Antigravity also loads `AGENTS.md` automatically; plugin-packaged rules require `rules/AGENTS.md`.) |
| **Claude Code (CLI & Desktop)** | `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `skills/indonesian-linguist/SKILL.md` | Install via `/plugin marketplace add m-ridha/indonesian-linguist` and `/plugin install indonesian-linguist@indonesian-linguist`, or `npx skills add m-ridha/indonesian-linguist`. |
| **OpenAI Codex (CLI & Desktop)** | `.codex-plugin/plugin.json`, `.agents/plugins/marketplace.json`, `skills/indonesian-linguist/SKILL.md`, `skills/indonesian-linguist/agents/openai.yaml`, `AGENTS.md` | Install via `codex plugin marketplace add m-ridha/indonesian-linguist` and `codex plugin add indonesian-linguist@indonesian-linguist`, or `npx skills add m-ridha/indonesian-linguist`. |
| **Gemini CLI** | `gemini-extension.json`, `AGENTS.md`, `commands/indonesian-linguist.toml`, `skills/indonesian-linguist/SKILL.md` | Install via `gemini extensions install https://github.com/m-ridha/indonesian-linguist`. |
| **OpenCode** | `skills/indonesian-linguist/SKILL.md`, `AGENTS.md` | Install via `npx skills add m-ridha/indonesian-linguist` (or copy `skills/indonesian-linguist/` into `~/.agents/skills/indonesian-linguist` or `.agents/skills/indonesian-linguist`). |
| **GitHub Copilot CLI** | `.github/plugin/plugin.json`, `commands/indonesian-linguist.toml`, `skills/indonesian-linguist/SKILL.md`, `AGENTS.md` | Install via `copilot plugin marketplace add m-ridha/indonesian-linguist` and `copilot plugin install indonesian-linguist@indonesian-linguist`. |
| **Cursor / Windsurf / Cline / Zed / Jules / Amp** | `skills/indonesian-linguist/SKILL.md` | Install via `npx skills add m-ridha/indonesian-linguist` (or copy `skills/indonesian-linguist/` into your agent's skills directory, such as `.cursor/skills/` or `.agents/skills/`, without copying this repository's `AGENTS.md`). |

---

## Self-Contained Single-Skill Architecture

Plugin marketplaces, `skills.sh` (`npx skills add`), and standalone agent skill installers scan `skills/<skill-name>/SKILL.md`. Isolating `SKILL.md`, `references/`, and `scripts/audit-id.js` inside `skills/indonesian-linguist/` avoids file duplication and prevents scanners from conflating repo-root `README.md` setup commands with skill runtime instructions.

To guarantee **only one skill** (`indonesian-linguist`) is exposed and self-contained across all distributions:
- [`skills/indonesian-linguist/SKILL.md`](../skills/indonesian-linguist/SKILL.md) is the sole canonical `SKILL.md` (`npm test` verifies that no root `SKILL.md` or duplicated root `references/` exists).
- `skills/indonesian-linguist/references/` and `skills/indonesian-linguist/scripts/audit-id.js` are the sole canonical source files (real files and directories, not symlinks), paired with `skills/indonesian-linguist/package.json` (`{"type": "commonjs"}`) so the bundled auditor still runs inside consumer projects using `"type": "module"`. Root `scripts/audit-id.js` is a thin CommonJS forwarding shim for existing CLI workflows (`node scripts/audit-id.js ...`). Whenever `skills/indonesian-linguist/scripts/audit-id.js` changes, run `npm run build:space` to keep `space/engine.bundle.js` synchronized.
