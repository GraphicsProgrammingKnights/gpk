# Contributing to the GPK website

## Pick an issue

Open [GitHub Issues](https://github.com/GraphicsProgrammingKnights/gpk/issues) and check the priority, acceptance criteria and comments. Contributions are voluntary.

| Priority | When to pick it up |
| --- | --- |
| P0 | Start here. These issues block launch. |
| P1 | Pick up a high-priority improvement when its dependencies are ready. |
| P2 | Leave these for later, including the ASCII logo and previous winners gallery. |

1. Check whether someone has already volunteered. An unassigned issue may already be in progress. Skip issues marked `blocked` until the dependency is resolved.
2. Leave a comment such as “I'll take this one and check the footer links on desktop and mobile.” That tells others you're working on it.
3. Share progress and blockers asynchronously in `#web-dev` with a link to the issue. If you need to step away, update the issue so someone else can pick it up.

Use `#dev-general` for general development questions. Keep decisions about a specific change on its issue or pull request so future contributors can find them.

## Local setup

Use **Node.js 24** and npm 10.5.1 or newer. Clone the repository if you haven't already.

```sh
git clone https://github.com/GraphicsProgrammingKnights/gpk.git
cd gpk
```

If you use nvm, run these commands from the repository root to select the version in `.nvmrc`. CI reads the same file.

```sh
nvm install
nvm use
```

Check your versions, install dependencies and start the website.

```sh
node --version
npm --version
npm ci
npm run dev
```

Open <http://localhost:3000>. Use `npm ci` to install the versions in the lockfile. Run it again when the lockfile changes.

Dues are paused. Leave Stripe credentials unset. Never commit environment files or paste secrets into issues, screenshots or pull requests.

## Start a focused branch

Run `git status` first. If you have unfinished changes, commit them on their own branch or stash them before switching. From a clean checkout, update `main` and create a branch for one focused change.

```sh
git switch main
git pull --ff-only origin main
git switch -c fix/footer-links
```

If the fast-forward fails, check the history and ask in `#web-dev` before proceeding. Never push directly to `main` or force-push a shared branch.

Use lowercase, hyphenated branch names. Commit messages use a lowercase summary under 70 characters with no final period.

| Change | Example branch | Example commit |
| --- | --- | --- |
| Feature | `feature/challenge-gallery` | `feat: display previous challenge winners` |
| Bug fix | `fix/footer-links` | `fix: reuse the hero discord invite in the footer` |
| Maintenance | `chore/update-node` | `chore: align node versions` |
| Documentation | `docs/github-issues-workflow` | `docs: explain how to claim github issues` |
| Refactor | `refactor/team-card` | `refactor: extract the team card` |
| Formatting | `style/format-globals` | `style: format global styles` |

## Validate your change

Reuse shared design tokens and components. Check the issue's acceptance criteria and review your diff before opening a PR.

```sh
git diff
git diff --check
npm run lint
npm run build
```

For UI changes, test on mobile and desktop. Check wrapping, horizontal scrolling, keyboard focus and browser zoom. Capture screenshots at both widths for the PR.

To inspect the production build locally, stop the dev server and run `npm run start`. For an optional Docker check, run `docker compose up --build` with port 3000 free. Stop it with `docker compose down`.

## Open a pull request

Stage only the files involved and review the staged diff. For a focused footer fix, the commands might look like this.

```sh
git add components/Footer.tsx
git diff --cached
git commit -m "fix: correct the footer discord invite"
git push -u origin fix/footer-links
```

1. Open a [pull request](https://github.com/GraphicsProgrammingKnights/gpk/compare) from your branch into `main`. Use the same title convention as your commit.
2. Fill out the PR template. Explain what changed and why, record the checks you ran and attach screenshots for UI changes.
3. Add the issue number under **Related Issues** in the PR description using one of the examples below.
4. Share the PR link in `#web-dev`. Check [GitHub Actions](https://github.com/GraphicsProgrammingKnights/gpk/actions) and address feedback on the same branch.

### Link a PR to an issue

Find the number next to the issue title on [GitHub Issues](https://github.com/GraphicsProgrammingKnights/gpk/issues). Replace `45` below with your issue number.

**Complete fix.** If the PR covers every acceptance criterion, use a closing keyword. GitHub links the PR to the issue and closes it when the PR merges into `main`.

```md
## Related Issues

Closes #45
```

**Partial fix.** If more work remains, reference the issue and explain what's left. GitHub turns the number into a clickable reference and keeps the issue open.

```md
## Related Issues

Refs #45

This PR fixes the footer Discord invite. The social links still need verification.
```
