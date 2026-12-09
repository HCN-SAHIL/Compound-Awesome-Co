# Site Backup & Emergency Rollback (`backup/`)

This folder contains a complete pre-redesign snapshot of **Compound Awesome Co.** taken before applying the superhero comic-panel UI theme.

## Contents
- `pre-comic-ui-snapshot.tar.gz` — Full snapshot of `src/`, `public/`, `supabase/`, `tests/`, and root config files (`package.json`, `tailwind.config.ts`, `next.config.ts`, etc.).
- `restore.sh` — One-command restore script to roll back to the previous UI if the site goes down or needs an immediate revert.

## How to Restore & Restart
Run from the repository root:

```bash
bash backup/restore.sh
npm install
npm run build
npm start
```

If deployed on Vercel, commit and push the restored files to `main` (or trigger a redeploy of the previous commit) to bring the site back online immediately.
