import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { ADMIN_STORAGE_KEY } from '@/config/site';

/**
 * MOCK authentication. Any email and password will work.
 * Replace the body of login/logout with Supabase Auth later; the context shape can stay.
 */
interface AuthCtx { isAuthed: boolean; email: string | null; login: (email: string) => void; logout: () => void }
const Ctx = createContext<AuthCtx | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [email, setEmail] = useState<string | null>(() => {
    try { return localStorage.getItem(ADMIN_STORAGE_KEY); } catch { return null; }
  });
  const login = useCallback((e: string) => {
    setEmail(e);
    try { localStorage.setItem(ADMIN_STORAGE_KEY, e); } catch { /* ignore */ }
  }, []);
  const logout = useCallback(() => {
    setEmail(null);
    try { localStorage.removeItem(ADMIN_STORAGE_KEY); } catch { /* ignore */ }
  }, []);
  const value = useMemo(() => ({ isAuthed: !!email, email, login, logout }), [email, login, logout]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAdminAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  return ctx;
}
