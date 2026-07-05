import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Mail } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function AuthModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { signInWithMagicLink, configured } = useAuth();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const { error } = await signInWithMagicLink(email);
    if (error) {
      setErrorMsg(error.message);
      setStatus('error');
    } else {
      setStatus('sent');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[250] flex items-center justify-center bg-[rgba(5,8,15,0.75)] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 20, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 10, scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 0.61, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-[min(400px,90vw)] rounded-2xl bg-ink2 p-7"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-[1.4rem]">
                Sign in to <span className="italic text-[var(--accent)]">Zen</span>Watch
              </h2>
              <button onClick={onClose} aria-label="Close" className="text-muted hover:text-paper">
                <X className="h-5 w-5" />
              </button>
            </div>

            {!configured ? (
              <p className="text-sm leading-relaxed text-muted">
                Supabase isn't configured yet. Add <code className="text-paper">VITE_SUPABASE_URL</code> and{' '}
                <code className="text-paper">VITE_SUPABASE_ANON_KEY</code> to a <code className="text-paper">.env</code>{' '}
                file (see <code className="text-paper">.env.example</code>) to enable real accounts.
              </p>
            ) : status === 'sent' ? (
              <p className="text-sm leading-relaxed text-muted">
                Check <span className="text-paper">{email}</span> for a sign-in link. Click it and you'll land right
                back here, signed in.
              </p>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-3.5">
                <p className="text-sm text-muted">
                  No password needed — we'll email you a one-tap sign-in link.
                </p>
                <div className="flex items-center gap-2 rounded-lg border border-ink3 bg-ink px-3.5 py-2.5">
                  <Mail className="h-4 w-4 text-muted" />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-transparent text-sm outline-none"
                  />
                </div>
                {status === 'error' && <p className="text-sm text-rust">{errorMsg}</p>}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="rounded-lg bg-paper py-2.5 font-bold text-ink transition hover:bg-white disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending…' : 'Send magic link'}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
