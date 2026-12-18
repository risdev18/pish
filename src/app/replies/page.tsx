'use client';

import { useState } from 'react';

interface ReplyItem {
  id: string;
  preset: string | null;
  message: string | null;
  created_at: string;
}

export default function RepliesPage() {
  const [password, setPassword] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [replies, setReplies] = useState<ReplyItem[]>([]);
  const [source, setSource] = useState<'supabase' | 'local' | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function fetchReplies(pw: string) {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/replies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: pw }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Could not unlock.');
        setLoading(false);
        return;
      }
      setReplies(Array.isArray(data.replies) ? data.replies : []);
      setSource(data.source === 'supabase' ? 'supabase' : 'local');
      setUnlocked(true);
    } catch {
      setError('Connection hiccup. Try again.');
    }
    setLoading(false);
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!password || loading) return;
    fetchReplies(password);
  }

  return (
    <main className="min-h-screen bg-midnight text-cream px-5 py-16 flex flex-col items-center">
      <div className="w-full max-w-xl">
        <p className="text-xs tracking-[0.25em] uppercase text-candle/80">Private Inbox</p>
        <h1 className="mt-2 font-serif italic text-3xl sm:text-4xl text-cream">
          Her Answers
        </h1>

        {!unlocked ? (
          <form
            onSubmit={handleLogin}
            className="mt-8 rounded-3xl border border-rosegold/25 bg-[#0c1226]/85 p-7 space-y-4"
          >
            <label htmlFor="admin-pw" className="block text-sm text-lavender/80">
              Enter your private password (default <code className="text-candle">1818</code> or{' '}
              <code className="text-candle">ADMIN_PASSWORD</code>)
            </label>
            <input
              id="admin-pw"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••"
              className="w-full min-h-[46px] rounded-2xl border border-rosegold/30 bg-midnight/80 px-4 text-cream focus:border-candle focus:outline-none"
              autoFocus
            />
            {error && (
              <p role="alert" className="text-xs text-blush/90">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading || !password}
              className="w-full min-h-[46px] rounded-full border border-candle/50 bg-candle/15 text-xs tracking-[0.2em] uppercase text-cream hover:bg-candle/25 disabled:opacity-40 transition-colors"
            >
              {loading ? 'Checking...' : 'View Answers'}
            </button>
          </form>
        ) : (
          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-lavender/70">
                {source === 'supabase'
                  ? 'Connected to Supabase (saves across all devices).'
                  : 'Local session mode — add Supabase env vars in Vercel to receive answers from her phone.'}
              </p>
              <button
                type="button"
                onClick={() => fetchReplies(password)}
                disabled={loading}
                className="min-h-[40px] px-4 rounded-full border border-rosegold/30 text-xs tracking-wider uppercase text-cream/80 hover:border-candle"
              >
                {loading ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>

            {replies.length === 0 ? (
              <div className="rounded-3xl border border-rosegold/20 bg-[#0c1226]/70 p-8 text-center text-sm text-lavender/65">
                No answers submitted yet.
              </div>
            ) : (
              replies.map((r) => (
                <article
                  key={r.id}
                  className="rounded-3xl border border-candle/25 bg-[#0c1226]/85 p-6 space-y-2 shadow-lg"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-lavender/55">
                    <span>{new Date(r.created_at).toLocaleString()}</span>
                  </div>
                  {r.preset && (
                    <p className="inline-block rounded-full border border-candle/40 bg-candle/15 px-3 py-1 text-xs text-candle">
                      {r.preset}
                    </p>
                  )}
                  {r.message ? (
                    <p className="font-serif italic text-xl text-cream leading-relaxed pt-1">
                      &ldquo;{r.message}&rdquo;
                    </p>
                  ) : (
                    <p className="text-xs text-lavender/50 italic">No extra note typed.</p>
                  )}
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </main>
  );
}
