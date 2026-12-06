# Agent Portability (`docs/agent-portability.md`)

`indonesian-linguist` is packaged as a **single-skill, multi-agent distribution** inspired by [Ponytail](https://github.com/DietrichGebert/ponytail) and [bahasa-skills](https://github.com/alvinindra/bahasa-skills).

Regardless of which AI coding agent or CLI harness you use, `indonesian-linguist` exposes **one unified skill** (`/indonesian-linguist`) and **one always-on instruction file** (`AGENTS.md` on workspace/instruction-tier harnesses), while progressively loading specialized reference modules from [`references/`](../references/) on demand.

---

## Supported Agent Adapters

| Host / Agent | Discovery Files Used | How It Works |
| --- | --- | --- |
| **Antigravity (IDE & `agy` CLI)** | `gemini-extension.json`, `plugin.json`, `skills/indonesian-linguist/SKILL.md` (`AGENTS.md` when in workspace) | Install via `agy plugin install https://github.com/m-ridha/indonesian-linguist` or `npx skills add m-ridha/indonesian-linguist` to expose `/indonesian-linguist`. (In a workspace checkout, Antigravity also loads `AGENTS.md` automatically; plugin-packaged rules require `rules/AGENTS.md`.) |
| **Claude Code (CLI & Desktop)** | `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `skills/indonesian-linguist/SKILL.md` | Install via `/plugin marketplace add m-ridha/indonesian-linguist` and `/plugin install indonesian-linguist@indonesian-linguist`, or `npx skills add m-ridha/indonesian-linguist`. |
| **OpenAI Codex (CLI & Desktop)** | `.codex-plugin/plugin.json`, `skills/indonesian-linguist/SKILL.md`, `skills/indonesian-linguist/agents/openai.yaml`, `AGENTS.md` | Install via `codex plugin marketplace add m-ridha/indonesian-linguist` and `codex plugin add indonesian-linguist@indonesian-linguist`, or `npx skills add m-ridha/indonesian-linguist`. |
| **Gemini CLI** | `gemini-extension.json`, `AGENTS.md`, `commands/indonesian-linguist.toml`, `skills/indonesian-linguist/SKILL.md` | Install via `gemini extensions install https://github.com/m-ridha/indonesian-linguist`. |
| **OpenCode** | `skills/indonesian-linguist/SKILL.md`, `AGENTS.md` | Install via `npx skills add m-ridha/indonesian-linguist` (or copy `skills/indonesian-linguist/` into `~/.agents/skills/indonesian-linguist` or `.agents/skills/indonesian-linguist`). |
| **GitHub Copilot CLI** | `.github/plugin/plugin.json`, `commands/indonesian-linguist.toml`, `skills/indonesian-linguist/SKILL.md`, `AGENTS.md` | Install via `copilot plugin marketplace add m-ridha/indonesian-linguist` and `copilot plugin install indonesian-linguist@indonesian-linguist`. |
| **Cursor / Windsurf / Cline / Zed / Jules / Amp** | `AGENTS.md`, `skills/indonesian-linguist/` | Copy `AGENTS.md` alongside `skills/indonesian-linguist/` into your project root so relative references resolve (or place `AGENTS.md` in `.windsurf/rules/` or `.clinerules/`; for Cursor `.cursor/rules/`, use a `.mdc` rule wrapper or keep `AGENTS.md` at the project root). |

---

## Single-Skill Sync Architecture

Plugin marketplaces, `skills.sh` (`npx skills add`), and standalone agent skill installers scan `skills/<skill-name>/SKILL.md`. Isolating `SKILL.md` inside `skills/indonesian-linguist/` prevents scanners from conflating repo-root `README.md` setup commands with skill runtime instructions.

To guarantee **only one skill** (`indonesian-linguist`) is exposed and self-contained across all distributions:
- [`skills/indonesian-linguist/SKILL.md`](../skills/indonesian-linguist/SKILL.md) is the sole canonical `SKILL.md` (`npm test` verifies that no root `SKILL.md` exists).
- `skills/indonesian-linguist/references/` and `skills/indonesian-linguist/scripts/` are real physical directories mirrored from root [`references/`](../references/) and [`scripts/`](../scripts/). Contributors must run `npm run sync` (or `node scripts/sync-skill.js`) whenever modifying canonical files under `references/` or `scripts/`; `npm test` validates that the copied assets match canonical sources byte-for-byte without mutating the checkout. This ensures isolated plugin caches in OpenAI Codex, Claude Code, and `skills.sh` preserve all relative links and scripts without depending on external symlinks.
