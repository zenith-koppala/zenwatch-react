import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useAuth } from '../hooks/useAuth';
import { useProfile } from '../hooks/useProfile';
import AuthModal from './AuthModal';
import Avatar from './Avatar';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/movies', label: 'Movies' },
  { to: '/anime', label: 'Anime' },
  { to: '/my-list', label: 'My List' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const searchQuery = useStore((s) => s.searchQuery);
  const setSearch = useStore((s) => s.setSearch);
  const { session } = useAuth();
  const { profile } = useProfile(session?.user.id ?? null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const label = profile.displayName || session?.user.email || '?';

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-[100] flex items-center justify-between px-6 py-4.5 transition-all duration-300 md:px-10 ${
        scrolled ? 'bg-ink/85 py-3 shadow-[0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md' : ''
      }`}
    >
      <NavLink to="/" className="flex items-baseline gap-0.5 text-[1.5rem] select-none">
        <span className="font-display font-medium italic text-ember">Zen</span>
        <span className="font-sans font-extrabold tracking-tight">Watch</span>
      </NavLink>

      <ul className="hidden gap-6 md:flex">
        {LINKS.map((l) => (
          <li key={l.to}>
            <NavLink
              to={l.to}
              className={({ isActive }) =>
                `relative pb-1 text-[0.92rem] transition-colors ${
                  isActive
                    ? 'text-paper after:absolute after:-bottom-2 after:left-0 after:right-0 after:h-[2px] after:rounded-full after:bg-[var(--accent)]'
                    : 'text-muted hover:text-paper'
                }`
              }
            >
              {l.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-4.5">
        <div className="flex items-center">
          {searchOpen && (
            <input
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search titles, genres…"
              className="mr-1.5 w-[150px] rounded-full border border-ink3 bg-ink2 px-3 py-1.5 text-sm text-paper outline-none focus-visible:outline-2 focus-visible:outline-[var(--accent)] md:w-[200px]"
            />
          )}
          <button
            onClick={() => {
              setSearchOpen((o) => !o);
              if (searchOpen) setSearch('');
            }}
            aria-label="Toggle search"
            className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-ink3"
          >
            {searchOpen ? <X className="h-[19px] w-[19px]" /> : <Search className="h-[19px] w-[19px]" />}
          </button>
        </div>

        {session ? (
          <NavLink to="/profile" aria-label="Your profile">
            <Avatar seed={profile.avatarSeed} label={label} size={32} />
          </NavLink>
        ) : (
          <button
            onClick={() => setAuthOpen(true)}
            className="rounded-full border border-paper/20 bg-paper/10 px-4 py-1.5 text-sm font-semibold transition hover:bg-paper/20"
          >
            Sign in
          </button>
        )}
      </div>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </header>
  );
}
