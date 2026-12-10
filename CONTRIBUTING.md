# Contributing

Thank you for helping improve the Hacknet Pathfinder Mod Catalogue.

This repository maintains a public catalogue of Hacknet modifications. A submission is a proposal for inclusion; it is not automatically accepted or merged.

## Ways to contribute

You can contribute in either of these ways:

1. **Submit a mod using GitHub Issues.** Use the **Submit a Mod** issue form. A maintainer will check the information and, if appropriate, prepare a change to `data/mods.json`.
2. **Open a pull request.** Fork the repository, edit `data/mods.json`, run the validation commands below, and open a pull request against `main`.

Please submit one logical change per pull request where practical. Avoid unrelated formatting changes.

## Catalogue data format

The catalogue currently uses Schema v1:

```json
{
  "schemaVersion": 1,
  "mods": []
}
```

Each entry in `mods` must contain these fields:

| Field | Type | Requirements |
|---|---|---|
| `id` | string | Unique, lowercase slug using letters, digits, and hyphens; starts with a letter or digit. |
| `name` | string | Non-empty display name; maximum 120 characters. |
| `repositoryOwner` | string | GitHub user or organization that owns the repository. |
| `description` | string | Short, factual description. Use an empty string if not yet known. |
| `category` | string | Non-empty category. Use an existing category where appropriate. |
| `version` | string or `null` | Current release/version if verified; otherwise `null`. |
| `supportedGameVersions` | array of strings | Only versions supported by reliable project information. |
| `tags` | array of strings | Relevant search tags; avoid duplicates. |
| `repository` | string | Canonical HTTPS URL of the mod's source repository. |

Do not invent version numbers, compatibility claims, authorship, or features. If a fact cannot be verified, leave it unknown where the schema allows or explain the uncertainty in the submission.

## Pull request requirements

Before opening a pull request:

- [ ] Keep `schemaVersion` at `1` unless a schema migration has been discussed and approved.
- [ ] Give each entry a unique `id`.
- [ ] Do not add a repository that is already represented in the catalogue.
- [ ] Use the canonical HTTPS repository URL.
- [ ] Keep `tags` and `supportedGameVersions` as arrays of strings.
- [ ] Do not include credentials, API tokens, private keys, passwords, or personal information.
- [ ] Do not modify unrelated entries or files.
- [ ] Run the validation commands and confirm they pass.

Run these commands from the repository root:

```powershell
npx --yes ajv-cli@5 validate -s schema/mods.schema.json -d data/mods.json --all-errors
node scripts/validate-catalogue.mjs
```

GitHub Actions also runs catalogue validation for relevant pull requests and pushes to `main`. A passing check is necessary but does not guarantee that a submission will be accepted; maintainers may request clarification or changes.

## Duplicate entries and updates

- Search the catalogue before submitting a new entry.
- Do not create a second entry for the same mod repository under a different name or ID.
- For an existing mod, propose an update to its existing entry rather than adding a duplicate.
- Explain removals and substantial metadata changes in the pull request description.

## Trusted Contributor Key

Trusted Contributor access is a separate, optional workflow managed by the R.T.S.P submission service when that service is available.

- Never include a Trusted Contributor Key in an issue, pull request, commit, screenshot, chat message, or public comment.
- The public issue forms do not request or accept keys.
- A Trusted Contributor Key does not grant permission to push directly to `main` or bypass required data validation.
- Keys are intended to be verified privately by the service, with permissions and revocation handled outside this public repository.

Until the private submission service is announced, use the normal issue or pull request process. Do not send a key to a maintainer through an improvised public channel.

## Security and abuse reports

Do not publish secrets, private personal data, or exploitable security details in a public issue. If GitHub's private vulnerability reporting is enabled for this repository, use the **Security** tab to report a security vulnerability privately. Otherwise, contact a repository maintainer through an established private channel. Do not post credentials or Trusted Contributor Keys.

A catalogue entry is a reference to an external project, not an endorsement or a guarantee that the mod is safe. Users should review and evaluate external software before installing it.

## Review and merging

All changes to the official catalogue are reviewed through pull requests. Automated checks validate the data structure and detect duplicate IDs and repository URLs. Maintainers make the final decision on acceptance and merging.

## License status

Check the repository's `LICENSE` file before reusing catalogue content. If no license file is present, do not assume that public visibility grants permission to redistribute or reuse the repository's contents. A repository license and, if needed, a separate data license should be selected before encouraging broad reuse.
