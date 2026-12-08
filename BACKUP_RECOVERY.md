# Backup & Disaster Recovery Procedures

1. **Database Backups:** Enable Supabase Automated Daily Backups (and Point-in-Time Recovery on Pro plans). Before any schema migration, run `pg_dump` or `supabase db dump -f backup_$(date +%F).sql`.
2. **Storage Media:** Product photos (`product-media`) and customer quote files (`quote-uploads`) should be synced weekly to an encrypted offline/cloud archive.
3. **Recovery Test:** Quarterly, restore the latest SQL dump into the Staging Supabase project and verify `orders`, `products`, `user_roles`, and `stock_movements` row counts.
4. **Secret Rotation:** If `SUPABASE_SERVICE_ROLE_KEY` is exposed, rotate it immediately in the Supabase dashboard and redeploy. The WhatsApp contact number is public configuration, not a secret.
