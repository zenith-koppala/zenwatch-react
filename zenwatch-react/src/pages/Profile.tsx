import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Check, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useProfile } from '../hooks/useProfile';
import { useStore } from '../store/useStore';
import Avatar from '../components/Avatar';

const AVATAR_SEEDS = [0, 1, 2, 3, 4, 5, 6, 7];

export default function ProfilePage() {
  const { session, signOut, configured } = useAuth();
  const userId = session?.user.id ?? null;
  const { profile, saveProfile } = useProfile(userId);
  const watchlist = useStore((s) => s.watchlist);

  const [name, setName] = useState(profile.displayName);
  const [seed, setSeed] = useState(profile.avatarSeed);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setName(profile.displayName);
    setSeed(profile.avatarSeed);
  }, [profile]);

  if (!configured) {
    return (
      <main className="px-6 py-32 pt-32 text-center text-muted md:px-10">
        <div className="mb-2 font-display text-[1.6rem] text-paper">Profiles need Supabase</div>
        <p>Connect Supabase (see the README) to enable accounts and profiles.</p>
      </main>
    );
  }

  if (!session) return <Navigate to="/" replace />;

  const displayLabel = name || session.user.email || '?';

  const handleSave = async () => {
    await saveProfile({ displayName: name, avatarSeed: seed });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <main className="mx-auto max-w-2xl px-6 pb-20 pt-32 md:px-10">
      <div className="mb-8 flex items-center gap-5">
        <Avatar seed={seed} label={displayLabel} size={72} />
        <div>
          <h1 className="font-display text-[1.8rem] font-semibold">{name || 'Your Profile'}</h1>
          <p className="font-mono text-sm text-muted">{session.user.email}</p>
        </div>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-ink2 p-5">
          <div className="font-mono text-2xl font-bold text-[var(--accent)]">{watchlist.size}</div>
          <div className="text-sm text-muted">Titles saved</div>
        </div>
        <div className="rounded-xl bg-ink2 p-5">
          <div className="font-mono text-2xl font-bold text-[var(--accent)]">
            {new Date(session.user.created_at).getFullYear()}
          </div>
          <div className="text-sm text-muted">Member since</div>
        </div>
      </div>

      <label className="mb-2 block font-mono text-[0.78rem] uppercase tracking-[0.1em] text-muted">
        Display name
      </label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="What should we call you?"
        className="mb-6 w-full rounded-lg border border-ink3 bg-ink2 px-4 py-3 text-paper outline-none focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
      />

      <label className="mb-3 block font-mono text-[0.78rem] uppercase tracking-[0.1em] text-muted">
        Avatar
      </label>
      <div className="mb-8 flex flex-wrap gap-3">
        {AVATAR_SEEDS.map((s) => (
          <button
            key={s}
            onClick={() => setSeed(s)}
            className={`relative rounded-lg transition ${seed === s ? 'ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-ink' : ''}`}
          >
            <Avatar seed={s} label={displayLabel} size={48} />
            {seed === s && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent)]">
                <Check className="h-2.5 w-2.5 text-ink" />
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleSave}
          className="rounded-lg bg-paper px-6 py-3 font-bold text-ink transition hover:bg-white active:scale-95"
        >
          {saved ? 'Saved ✓' : 'Save changes'}
        </button>
        <button
          onClick={signOut}
          className="flex items-center gap-2 rounded-lg border border-paper/20 bg-paper/10 px-6 py-3 font-semibold transition hover:bg-paper/20"
        >
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </div>
    </main>
  );
}
