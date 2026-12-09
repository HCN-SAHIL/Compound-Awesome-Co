import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';

const DEFAULT_ADMIN_EMAILS = [
  'compoundawesomeco.2025@gmail.com',
  'nightmarex786@gmail.com',
  'sahilmrshaikh.edu@gmail.com',
];

export function isAllowedAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  const raw = process.env.ADMIN_ALLOWED_EMAIL?.trim();
  const allowed = raw
    ? raw.split(',').map((e) => e.trim().toLowerCase()).filter(Boolean)
    : DEFAULT_ADMIN_EMAILS;
  return allowed.includes(email.trim().toLowerCase());
}

export async function requireAdmin(options?: { requireMfa?: boolean }) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    redirect('/login?next=/admin');
  }
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/login?next=/admin');
  }

  // Restrict admin access exclusively to configured founder/developer admin emails
  if (!isAllowedAdminEmail(user.email)) {
    redirect('/');
  }

  const { data: roleRow, error: roleError } = await supabase
    .from('user_roles')
    .select('role')
    .eq('user_id', user.id)
    .eq('role', 'admin')
    .maybeSingle();

  if (roleError || !roleRow) {
    redirect('/');
  }

  const enforceMfa = options?.requireMfa ?? process.env.REQUIRE_ADMIN_MFA === 'true';
  if (enforceMfa) {
    const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (aal && aal.nextLevel === 'aal2' && aal.currentLevel !== 'aal2') {
      redirect('/login?mfa=required');
    }
  }

  return { user, supabase };
}
