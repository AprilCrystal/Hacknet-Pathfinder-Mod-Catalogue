# Contributing

Thank you for helping improve the Hacknet Pathfinder Mod Catalogue.

This repository maintains a public catalogue of Hacknet modifications. A submission is a proposal for inclusion; it is not automatically accepted or merged.

## Submit catalogue changes

Open the [R.T.S.P Contribute page](https://rtsp-aprilcrystal.com/contribute), sign in with GitHub, and open the catalogue editor. A contact email is required for every single or batch submission. The R.T.S.P Worker stores it for administrators and creates a pull request in this repository.

Keep contact details out of catalogue entries, issue forms, PR comments and commit messages. The review workflow receives the proposed catalogue changes and the signed review mode.

### Compatibility evidence

Optional `compatibilityEvidence` is an array of up to 24 objects. Each has a `target` of `game` or `pathfinder`, a `version`, and at least one HTTPS `url` or plain-text `note`. Game evidence must match a value in `supportedGameVersions`. A loader requirement never implies a Hacknet game version. Cite the exact README or release and distinguish an upstream requirement from your own test result. Leave unsupported claims out.

### Website submissions

Use the Key input only. Do not include a Key in files, screenshots, commit messages, PR text or comments. A valid Key bound to your account and covering all edits can qualify for automatic merge after validation and content moderation. Unbound legacy Keys require maintainer review. Deletions require an administrator-issued Key bound to your account with delete permission.

The site signs the PR number, head SHA, branch, review mode and submitting account. Editing a signed branch invalidates automatic review. Resubmit changed content through the site. The original author uses a GitHub noreply address. Prefer merge commits to preserve authorship. The bot remains the committer and PR opener.

Merged PRs are reconciled into `contributer.md`. Automation replaces only the marked credits block. Unverified bot submissions remain pending attribution. Credits never grant Key privileges. A scheduled run repairs missed events and manual runs can retry failures.

## Propose long-form mod details

Sign in on the mod's details page and choose **Suggest changes via PR**. Compare the published and proposed Markdown. The site bot creates a public PR on a dedicated `details/` branch. Your GitHub login and numeric ID are public. Never include contact details, credentials or private notes.

To open a manual PR, use the editor's manual option or follow these steps.

1. Read `https://rtsp-aprilcrystal.com/api/details?id=hacknet-pathfinder` with your target ID. Copy the current `detail.version` (0 for an empty initial record) and start from `detail.body`.
2. Add exactly one regular UTF-8 file at `proposals/details/<modId>/<proposalId>.json`. Use a fresh UUID for the proposal ID. Copy the [example](.github/detail-example.json) and replace the values. Only `modId`, `baseVersion` and `body` are allowed. Submit the full new body, up to 20,000 UTF-16 units and 128 KiB for the file. An empty string proposes clearing the description. Use Markdown with HTTP(S) links, no active HTML. Do not change the short description, catalogue data, scripts or prior proposal files.
3. Open against main. Include evidence for compatibility, authorship or version claims. GitHub checks the file and live base version. Follow the automated review link. A contributor to that mod's source repository or a site administrator must approve this exact commit on R.T.S.P. Resolve drafts first. Changes require another review.
4. A maintainer merges the approved PR. Ordinary catalogue automation cannot approve or merge it. The trusted workflow verifies the final file, approval and current version before updating D1. Unapproved merges do not publish. For a conflict, start again from the latest version with a new proposal ID.

Maintainers can rerun **Review and publish mod details** on main with the PR number after an outage. The callback is signed with the existing catalogue review secret and derives the PR state from GitHub. Replays never reapply a published proposal. Only the trusted main scripts receive credentials. The separate PR checks run read-only. Never check out a PR head in the trusted job.

## Catalogue data format

Schema v1 accepts optional `dependencies`. Leave it out when requirements are unknown. Only record required runtime dependencies verified in upstream installation instructions or release notes. Include the evidence in the PR. Prefer catalogue IDs. For example, an entry requiring Pathfinder and an external runtime can use

```json
"dependencies": [
  { "id": "hacknet-pathfinder" },
  { "name": ".NET 8 Runtime", "url": "https://dotnet.microsoft.com/en-us/download/dotnet/8.0" }
]
```

External links must use HTTPS without embedded credentials. Duplicate targets, self-references and missing IDs are invalid. Update inbound references before removing a mod or in the same change. Cycles are reported for review without blocking the change. On site edits use an explicit empty list to clear known dependencies. Omission preserves existing links for older clients.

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

GitHub Actions also runs catalogue validation for relevant pull requests and pushes to `main`. A passing format check is required. The signed website workflow automatically merges eligible administrator-key submissions. Ordinary submissions stay open for a maintainer.

## Duplicate entries and updates

- Search the catalogue before submitting a new entry.
- Do not create a second entry for the same mod repository under a different name or ID.
- For an existing mod, propose an update to its existing entry rather than adding a duplicate.
- Explain removals and substantial metadata changes in the pull request description.

## Contributor Keys

Contributor Keys are optional. An administrator-issued Key with the required permissions can qualify a signed submission for format-only review. Other website submissions go through automated data checks and Workers AI feedback, then wait for a maintainer to merge. Use the R.T.S.P contributor account to manage your Keys or request renewal of an expired Key. Enter a Key only in the website's submission form.

## Security and abuse reports

Do not publish secrets, private personal data, or exploitable security details in a public issue. If GitHub's private vulnerability reporting is enabled for this repository, use the **Security** tab to report a security vulnerability privately. Otherwise, contact a repository maintainer through an established private channel. Do not post credentials or Trusted Contributor Keys.

A catalogue entry is a reference to an external project, not an endorsement or a guarantee that the mod is safe. Users should review and evaluate external software before installing it.

## Review and merging

All changes to the official catalogue are reviewed through pull requests. Automated checks validate the data structure and detect duplicate IDs and repository URLs. The R.T.S.P Worker posts automated feedback on ordinary website submissions. A maintainer decides whether to merge. After an approved catalogue change lands here, the sync workflow updates the main R.T.S.P repository.

## License status

Check the repository's `LICENSE` file before reusing catalogue content. If no license file is present, do not assume that public visibility grants permission to redistribute or reuse the repository's contents. A repository license and, if needed, a separate data license should be selected before encouraging broad reuse.
