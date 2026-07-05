import { describe, it, expect, beforeEach } from 'vitest';
import { useStore } from '../useStore';

// Supabase isn't configured in the test environment (no env vars set), so
// toggleWatchlist only exercises its local, optimistic-update path here —
// which is exactly the behavior we want to lock in with a test.
describe('useStore watchlist', () => {
  beforeEach(() => {
    useStore.setState({ watchlist: new Set(), userId: null });
  });

  it('starts empty', () => {
    expect(useStore.getState().isSaved(1)).toBe(false);
  });

  it('adds a title on first toggle', () => {
    useStore.getState().toggleWatchlist(42);
    expect(useStore.getState().isSaved(42)).toBe(true);
  });

  it('removes a title on second toggle', () => {
    useStore.getState().toggleWatchlist(42);
    useStore.getState().toggleWatchlist(42);
    expect(useStore.getState().isSaved(42)).toBe(false);
  });

  it('tracks multiple independent titles', () => {
    useStore.getState().toggleWatchlist(1);
    useStore.getState().toggleWatchlist(2);
    expect(useStore.getState().isSaved(1)).toBe(true);
    expect(useStore.getState().isSaved(2)).toBe(true);
    expect(useStore.getState().isSaved(3)).toBe(false);
  });

  it('hydrateWatchlist replaces the whole set', () => {
    useStore.getState().toggleWatchlist(1);
    useStore.getState().hydrateWatchlist([5, 6, 7]);
    expect(useStore.getState().isSaved(1)).toBe(false);
    expect(useStore.getState().isSaved(5)).toBe(true);
    expect(useStore.getState().isSaved(7)).toBe(true);
  });
});
