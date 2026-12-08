# Deployment & Staging-to-Production Checklist

1. **GitHub:** Push this repository to a private GitHub repo owned by Compound Awesome Co.
2. **Separate Environments:** Create two Supabase projects (`compound-awesome-staging` and `compound-awesome-prod`). Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in each environment to the workshop contact number.
3. **Vercel:** Import the GitHub repo in Vercel. Map `main` branch to Production env vars and `staging` / Preview branches to Staging env vars.
4. **WhatsApp orders:** Set `NEXT_PUBLIC_WHATSAPP_NUMBER=917738260440` (digits only) in the production environment. Product pages and the cart open WhatsApp with a prefilled order containing item names, SKUs, selected options, quantities, prices, and product links. No online payment is collected; confirm shipping and payment directly with the customer.
5. **Admin MFA:** Enable TOTP MFA in Supabase Auth -> Providers/MFA so `/admin` enforces `aal2`.

## Automatic Recovery

For a server/VPS deployment, run the standalone container:

```bash
cp .env.example .env.production
npm run start:docker
npm run watchdog
```

Docker is configured with `restart: unless-stopped` and a health check against `/api/health`. It restarts the application after repeated container health failures. The watchdog also restarts the container when the public health endpoint becomes unavailable.

For Vercel deployment, serverless instances recover automatically; configure a Vercel uptime check for `/api/health` and use Vercel/hosting platform alerting.

## Spam and Brute-force Protection

The application middleware applies:

- 10 checkout requests per 10 minutes per IP.
- 120 API requests per minute per IP.
- A temporary block after a limit is exceeded.
- Security headers for clickjacking, MIME sniffing, referrer leakage, and HTTPS-only delivery.

Middleware rate limits are process-local. For protection across multiple servers or regions, configure Cloudflare, Vercel Firewall, or a reverse proxy with a distributed rate limiter. Block repeated login/check-out failures, challenge suspicious traffic, and enable geographic and bot rules appropriate to the customer base.

## Five-day Backups

`.github/workflows/scheduled-backup.yml` creates a verified full Git bundle every five days and pushes it to `HCN-SAHIL/Compound-Awesome-Co-backup`. The backup workflow also stores each dated bundle inside the backup repository.

Configure this repository secret before enabling scheduled backups:

- `BACKUP_REPO_TOKEN`: A fine-grained GitHub PAT with read/write access to `Compound-Awesome-Co-backup` contents.

You can trigger a backup immediately with **Actions -> Scheduled repository backup -> Run workflow**.

For database protection, configure Supabase point-in-time recovery or scheduled database exports in addition to the Git snapshot. Never store database exports or secrets in Git.
