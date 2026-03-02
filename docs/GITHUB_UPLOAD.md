# GitHub Upload Guide

This repository is ready to be uploaded as a complete website codebase.

## Option A: Push with GitHub CLI (recommended)

```bash
# authenticate once
# gh auth login

gh repo create <owner>/<repo-name> --private --source . --remote origin --push
```

To create a public repository, replace `--private` with `--public`.

## Option B: Push with HTTPS + Personal Access Token

```bash
git remote add origin https://github.com/<owner>/<repo-name>.git
git branch -M main
git push -u origin main
```

If prompted for credentials:
- username: your GitHub username
- password: GitHub Personal Access Token (classic or fine-grained)

## Option C: Non-interactive CI/CD push (token from env)

Use the helper script:

```bash
export GITHUB_OWNER=<owner>
export GITHUB_REPO=<repo-name>
export GITHUB_TOKEN=<token>
./scripts/publish_github.sh
```

The script will:
1. Configure `origin` if missing.
2. Switch branch name to `main`.
3. Push the complete codebase to GitHub.

## Notes

- Make sure the token has `repo` scope (private repos) or `public_repo` (public repos).
- Rotate tokens regularly and never commit secrets.
