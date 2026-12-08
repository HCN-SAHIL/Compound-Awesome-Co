# Site Backup & Emergency Rollback (`backup/`)

This folder contains a complete pre-redesign snapshot of **Compound Awesome Co.** taken before applying the superhero comic-panel UI theme.

## Contents

- `Compound-Awesome-Co-main-2026-12-08.bundle` - Complete restorable Git history for the 2026-12-08 snapshot.
- `pre-comic-ui-snapshot.tar.gz` - Full snapshot of `src/`, `public/`, `supabase/`, `tests/`, and root config files (`package.json`, `tailwind.config.ts`, `next.config.ts`, etc.).
- `restore.sh` - One-command restore script to roll back to the previous UI if the site goes down or needs an immediate revert.

## Restore a Git Bundle

Clone or restore the Git bundle separately:

```bash
git clone backup/Compound-Awesome-Co-main-2026-12-08.bundle restored-site
cd restored-site
git switch main
```

## How to Restore & Restart

Run from the repository root:

```bash
bash backup/restore.sh
npm install
npm run build
npm start
```

If deployed on Vercel, commit and push the restored files to `main` (or trigger a redeploy of the previous commit) to bring the site back online immediately.
