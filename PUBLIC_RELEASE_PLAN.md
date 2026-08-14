# Public release plan

This is a preflight plan for a possible public sibling repository. It does not authorise publishing, change the visibility of the existing repository or alter the existing OpenAI Sites deployment.

## Non-negotiable boundary

- Keep the existing Verneda repository and its complete Git history private.
- Never push, mirror or import that history into the future public repository. Historic commits contain personal trip-date copy and the 17 photographs later replaced by original illustrations; replacing a file in a later commit does not remove its old blob from Git history.
- Create the public sibling from a fresh snapshot of the reviewed safe tree, with new Git history beginning with one initial commit.
- Never copy `.git` or any of its contents.
- Exclude `.openai/hosting.json` and the complete `.openai/` directory. The hosting file connects this private project to the existing OpenAI Sites deployment and is not part of the public source release.
- Keep future updates curated and reviewed. Do not configure an automatic full-history mirror between the private and public repositories.

## Snapshot allowlist

Copy only these paths from a clean, reviewed private-tree checkout:

```text
app/**
build/**
public/**
tests/**
worker/**
.gitignore
ASSET_PROVENANCE.md
CONTENT_LICENSE.md
IMAGEGEN_ASSETS.md
LICENSE
PUBLIC_RELEASE_PLAN.md
README.md
eslint.config.mjs
next-env.d.ts
next.config.ts
package.json
package-lock.json
tsconfig.json
vite.config.ts
```

The allowlist is intentional: anything not listed stays out until it has been reviewed and added explicitly.

## Required exclusions

Do not copy or generate any of the following in the public snapshot:

```text
.git/**
.openai/**
.env*
.dev.vars*
.npmrc
credentials*.json
*.pem
*.key
*.p12
*.pfx
id_rsa
id_ed25519
node_modules/**
dist/**
.next/**
.vinext/**
out/**
coverage/**
.wrangler/**
outputs/**
work/**
.playwright-cli/**
.DS_Store
*.log
local screenshots, archives and temporary files
```

Before the initial public commit, scan the exported directory again for credentials, authentication artefacts, personal filesystem paths and anything outside the allowlist.

## Asset and licence boundary

- The licensing decision is complete for the future public snapshot: application software source, tests, build scripts and configuration use MIT; covered original guide copy and original project illustrations use CC BY 4.0 to the extent copyright and related rights apply.
- Include `LICENSE` and `CONTENT_LICENSE.md` with the public snapshot.
- Include `ASSET_PROVENANCE.md` and `IMAGEGEN_ASSETS.md` with the public snapshot.
- Keep each third-party asset under its own stated terms and retain its source, licence and required attribution:
  - `public/media/encantats.jpg` — CC0 1.0.
  - `public/media/hikes/amitges.jpg` — CC BY-SA 3.0.
  - `public/media/gerber.jpg` — CC BY-SA 3.0.
  - `public/media/estany-llong.jpg` — CC BY-SA 4.0.
- Keep `public/favicon.svg`, the project logo and visual brand identifiers reserved and outside the CC BY 4.0 grant.
- Do not apply either project licence to third-party names, trademarks or material, and do not imply endorsement.
- Dependencies remain separate third-party works. The direct dependency set is permissively licensed, while the lockfile also resolves transitive MPL-2.0, LGPL-3.0-or-later and CC BY 4.0 components. Do not copy `node_modules` or generated build output into the public repository, and review any notice or distribution obligations before publishing compiled artefacts elsewhere.

## Preflight findings to carry forward

- A pattern-based scan found no high-confidence credential, private key, token, environment file or personal filesystem path in the current tracked tree or private history.
- The current `.openai/hosting.json` contains the expected Sites project binding. It is not a credential, but it is private deployment configuration and is excluded from the public snapshot.
- Every one of the 23 currently bundled visual assets is covered by `ASSET_PROVENANCE.md`: 19 are original project artwork and four are verified reusable third-party photographs.
- The current site intentionally retains public-facing author attribution and the family context of children aged four and six. Confirm that this context is still wanted before creating the public sibling; it is not changed as part of this documentation-only preflight.

## Future creation checklist

1. Start from a clean, validated private-tree commit containing the reviewed licence and scope files.
2. Copy the allowlist into a new empty directory, applying every exclusion above.
3. Re-run secret, personal-data, dependency-licence and asset-provenance checks on that directory.
4. Confirm the MIT and CC BY 4.0 scope notices remain intact without altering the individual third-party terms or reserved-branding exclusions.
5. Initialise a new Git repository in the exported directory only; create one reviewed initial commit.
6. Create and connect the public sibling repository only after an explicit separate approval.
7. For later releases, copy and review selected safe-tree changes rather than sharing Git ancestry or automating a full-history sync.
