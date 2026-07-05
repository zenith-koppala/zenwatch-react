import { useEffect, useState, useCallback } from 'react';
import { supabase, supabaseConfigured } from '../lib/supabaseClient';

export interface Profile {
  displayName: string;
  avatarSeed: number;
}

const DEFAULT_PROFILE: Profile = { displayName: '', avatarSeed: 0 };

export function useProfile(userId: string | null) {
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!supabaseConfigured || !userId) {
      setProfile(DEFAULT_PROFILE);
      return;
    }
    setLoading(true);
    supabase
      .from('profiles')
      .select('display_name, avatar_seed')
      .eq('id', userId)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          setProfile({ displayName: data.display_name ?? '', avatarSeed: data.avatar_seed ?? 0 });
        }
        setLoading(false);
      });
  }, [userId]);

  const saveProfile = useCallback(
    async (next: Profile) => {
      setProfile(next); // optimistic
      if (!supabaseConfigured || !userId) return { error: new Error('Not signed in') };
      const { error } = await supabase.from('profiles').upsert({
        id: userId,
        display_name: next.displayName,
        avatar_seed: next.avatarSeed,
        updated_at: new Date().toISOString(),
      });
      return { error };
    },
    [userId],
  );

  return { profile, loading, saveProfile };
}
