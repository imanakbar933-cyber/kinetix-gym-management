# Contributing Guide

## Branches
- `main`: release-ready code only. Only the team leader merges `develop` into `main`.
- `develop`: integration branch. Nobody works directly on it.
- `feature/<name>`: new feature or page (kebab-case)
- `bugfix/<name>`: bug fix
- `hotfix/<name>`: urgent fix

## Workflow
1. Pick your issue and move its card to **In Progress**.
2. Create your own branch from `develop`:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/your-feature-name
   ```
3. Work only on your branch. Commit after each component.
4. Push your branch and open a Pull Request into `develop` with `Closes #issue-number`.
5. Another member reviews and approves. Then **Squash and merge**.
6. Run `git checkout develop` and `git pull origin develop`.

## Commit messages
Format: `type(scope): short description` (under 72 characters, present tense)

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

Examples:
- `feat(pos): add cart component`
- `fix(auth): correct login validation message`

## Code rules
- Functional components with hooks only
- Component files in PascalCase, variables in camelCase
- Global CSS only, no inline styles, prefix class names (e.g. `.pos__title`)
- Use CSS variables for colors, never hard-coded colors
- Handle loading, error and empty states
- Responsive for desktop and mobile
- Use async/await with try/catch
- Never commit `.env` files or secrets
- Only the team leader edits `global.css` and `main.jsx` structure; add your own routes only in your own section

## Review
Nobody approves their own PR. Reviewer order: Iman → Rahima → Muneeba → Iman.