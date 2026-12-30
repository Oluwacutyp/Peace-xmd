# Changelog

All notable changes to Peace-xmd. Versions follow semver; releases are
tagged `vX.Y.Z` and published on GitHub Releases. The bot checks for a
newer release on connect and notifies the owner (PEACE_UPDATE_NOTIFY=off
to silence).

## [2.3.0] - 2026-12-30
### Added
- One-click deploy: Render blueprint (`render.yaml`), Heroku button
  (`app.json` + `Procfile`), Railway (`railway.toml`), Koyeb (`koyeb.yaml`),
  plus Botkeep / bot-hosting panel guidance in the README.
- Session pairing helper: `npm run pair -- <number>` validates the number,
  reports an existing session, and starts in pairing-code mode.
- Update notify: owner DM + log + `/healthz` fields when a newer release
  exists. Never auto-updates.
- MIT `LICENSE`, marketing badges, this changelog, tag-driven release
  workflow.

## [2.2.0] - 2026-12-29
- 842 commands: Jianghu living-world waves, novel systems, work/craft
  loops with scene cards, FEE-gap group protection/automation/AI/media,
  Baileys 7.3.1, vcard pills, admin badge, status reactions, gold tier.
