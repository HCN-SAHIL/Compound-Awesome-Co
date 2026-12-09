'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Mail, Lock } from 'lucide-react';
import { createBrowserClient } from '@supabase/ssr';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('compoundawesomeco.2025@gmail.com');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setStatus(null);

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !anonKey) {
      setError('Supabase environment variables are not configured on this deployment.');
      setLoading(false);
      return;
    }

    try {
      const supabase = createBrowserClient(url, anonKey);
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (authError) {
        setError(authError.message);
      } else {
        setStatus('Signed in! Redirecting to Admin Control Panel...');
        router.push('/admin');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="workshop-card p-6 sm:p-8 bg-parchment-50 space-y-6">
        <div className="space-y-2 border-b-[3px] border-comic-ink pb-4">
          <span className="guild-stamp">
            <ShieldCheck className="w-3.5 h-3.5" /> Admin Access
          </span>
          <h1 className="font-comic text-3xl text-iron-900">Founder Sign-In</h1>
          <p className="text-xs text-iron-700 font-mono">
            Restricted to authorized admin emails (<span className="font-bold">compoundawesomeco.2025@gmail.com</span>, <span className="font-bold">nightmarex786@gmail.com</span>, &amp; <span className="font-bold">sahilmrshaikh.edu@gmail.com</span>).
          </p>
        </div>

        {error && (
          <div className="bg-rust-600/10 border-2 border-rust-600 p-3 font-mono text-xs text-rust-800">
            {error}
          </div>
        )}
        {status && (
          <div className="bg-brass-400 border-2 border-[#0D0F18] p-3 font-mono text-xs font-bold text-[#0D0F18]">
            {status}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-iron-800 mb-1">
              <Mail className="w-3.5 h-3.5 inline mr-1" /> Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-parchment-100 border-2 border-comic-ink px-3 py-2 text-sm text-iron-900"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-iron-800 mb-1">
              <Lock className="w-3.5 h-3.5 inline mr-1" /> Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-parchment-100 border-2 border-comic-ink px-3 py-2 text-sm text-iron-900"
            />
          </div>

          <button type="submit" disabled={loading} className="workshop-btn-primary w-full">
            {loading ? 'Verifying...' : 'Sign In to /admin'}
          </button>
        </form>

        <div className="pt-2 text-center">
          <Link href="/" className="font-mono text-xs font-bold uppercase text-iron-700 hover:text-rust-600">
            ← Back to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
