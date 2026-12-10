## Summary

Describe the catalogue change and why it is needed.

## Changes

- [ ] Add a mod entry
- [ ] Update an existing entry
- [ ] Remove an entry
- [ ] Change schema or validation tooling
- [ ] Other

## Validation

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
