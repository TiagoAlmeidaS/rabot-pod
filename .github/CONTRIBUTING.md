# Contributing to Rabot POD

Thank you for your interest in contributing to Rabot POD. This document outlines how to participate in the project.

---

## Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](https://www.contributor-covenant.org/version/2/1/code_of_conduct/). By participating, you agree to uphold these standards.

---

## Ways to Contribute

- **Bug reports** — Open an issue with the `bug` label and include reproduction steps
- **Feature requests** — Open an issue with the `enhancement` label describing the use case
- **Code contributions** — Pick up an issue tagged `good first issue` or `help wanted`
- **Documentation** — Improve README, inline docs, or add examples
- **Testing** — Add unit or integration tests to improve coverage

---

## Development Setup

### Prerequisites

- Node.js 20+
- pnpm 9+
- Docker and Docker Compose

### Steps

```bash
# Fork and clone
git clone https://github.com/<your-username>/rabot-pod.git
cd rabot-pod

# Install dependencies
pnpm install

# Start infrastructure
docker compose up -d

# Set up environment
cp apps/api/.env.example apps/api/.env

# Run migrations
pnpm --filter api db:migrate

# Start dev servers
pnpm dev
```

---

## Branching Strategy

| Branch | Purpose |
|---|---|
| `main` | Stable, production-ready code |
| `dev` | Integration branch for features |
| `feat/<name>` | Feature branches |
| `fix/<name>` | Bug fix branches |
| `docs/<name>` | Documentation changes |

All pull requests should target `dev`, not `main`.

---

## Pull Request Guidelines

1. **One thing per PR** — Keep PRs focused and reviewable
2. **Reference the issue** — Include `Closes #<issue-number>` in the PR description
3. **Write tests** — New features and bug fixes should include tests
4. **Update docs** — Update README or inline docs if the change affects usage
5. **Pass CI** — All checks must pass before review

### PR Description Template

```markdown
## Summary
Brief description of what this PR does.

## Changes
- Change 1
- Change 2

## Testing
How to test this change manually.

## Related Issues
Closes #<issue-number>
```

---

## Code Style

This project uses:

- **TypeScript** — All new code should be typed
- **ESLint** — Run `pnpm lint` before submitting
- **Prettier** — Run `pnpm format` to auto-format

---

## Commit Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add mockup generation for hoodies
fix: correct print area coordinates for mugs
docs: update API route documentation
chore: upgrade sharp to v0.33
```

---

## Module Architecture

Each backend module in `apps/api/src/modules/` follows this structure:

```
module-name/
├── module-name.service.ts    # Business logic
├── module-name.controller.ts # Route handlers
├── module-name.types.ts      # TypeScript interfaces
├── module-name.schema.ts     # DB schema (Drizzle)
├── module-name.test.ts       # Unit tests
└── index.ts                  # Public exports
```

---

## Bounties

Some issues carry bounties for community contributors. Look for the `bounty` label. Bounty amounts and payment terms are described in each issue.

---

## Questions?

Open a discussion at [github.com/rabot-town/rabot-pod/discussions](https://github.com/rabot-town/rabot-pod/discussions) or join the [Rabot Town community](https://github.com/rabot-town).
