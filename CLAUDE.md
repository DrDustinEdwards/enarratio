# CLAUDE.md - enarratio

Enarratio draws accessible, server-rendered charts into the HTML: the npm package `enarratio` and its gallery at https://enarratio.dustinedwards.info. Public research software, headed for JOSS.

## Rules for this repo

- **Independence.** The npm package stays independent of Capsomer (it ships its own themeable CSS); only the gallery uses Capsomer.
- **Production.** Never deploy, tag, release or run production DDL from a session, except a table drop Dustin approved on a card with row counts; a merge deploys. Back up and restore D1 only with d1-dump.

## Commands

- `npm run check`. `npm run test:browser` runs in CI.
