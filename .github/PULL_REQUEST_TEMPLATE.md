## Summary

Describe the catalogue change and why it is needed.

## Changes

- [ ] Add a mod entry
- [ ] Update an existing entry
- [ ] Propose mod details (one new JSON under `proposals/details/`, no catalogue edits)
- [ ] Remove an entry
- [ ] Change schema or validation tooling
- [ ] Other

## Validation

For details only, specify the mod ID, base version, supporting evidence and the reason for the change. Follow the bot link for site approval of the current commit before merge. Skip the catalogue-only checks below.

- [ ] `data/mods.json` follows Schema v1.
- [ ] IDs are unique.
- [ ] Repository URLs are HTTPS and unique.
- [ ] I ran `npx --yes ajv-cli@5 validate -s schema/mods.schema.json -d data/mods.json --all-errors`.
- [ ] I ran `node scripts/validate-catalogue.mjs`.
- [ ] No credentials, tokens, private keys, passwords, or private personal information are included.

## Sources

Provide public sources that support the submitted metadata.

## Notes for reviewers

Mention any uncertainty, compatibility caveats, or potentially breaking changes.
