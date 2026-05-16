import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import type { Profile } from '../types/database';
import { fetchProfile, upsertProfile } from '../services/profile.service';

const WORKSHOP_CODE = '2402';

type AuthContextValue = {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  workshopCodeVerified: boolean;
  signIn: (email: string, password: string, workshopCode: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [workshopCodeVerified, setWorkshopCodeVerified] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setUser(data.session?.user ?? null);
      if (data.session?.user) {
        fetchProfile(data.session.user.id).then(setProfile);
        setWorkshopCodeVerified(true);
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, newSession) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);
      if (event === 'SIGNED_IN' && newSession?.user) {
        (async () => {
          let p = await fetchProfile(newSession.user.id);
          if (!p) {
            await upsertProfile({
              id: newSession.user.id,
              email: newSession.user.email ?? null,
              full_name: newSession.user.user_metadata?.full_name ?? null,
              role: 'pending',
            });
            p = await fetchProfile(newSession.user.id);
          }
          setProfile(p);
        })();
      } else if (event === 'SIGNED_OUT') {
        setProfile(null);
        setWorkshopCodeVerified(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function signIn(email: string, password: string, workshopCode: string) {
    if (workshopCode !== WORKSHOP_CODE) {
      return { error: 'Mã xưởng trưởng không đúng. Vui lòng liên hệ quản lý để lấy mã.' };
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: 'Email hoặc mật khẩu không đúng.' };
    setWorkshopCodeVerified(true);
    return { error: null };
  }

  async function signOut() {
    await supabase.auth.signOut();
  }

  return (
    <AuthContext.Provider value={{ session, user, profile, loading, workshopCodeVerified, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
