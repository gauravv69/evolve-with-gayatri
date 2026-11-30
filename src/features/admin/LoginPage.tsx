import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import { LogoMark } from '@/components/common/Logo';
import { useAdminAuth } from '@/hooks/useAdminAuth';

export default function LoginPage() {
  const { isAuthed, login } = useAdminAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('gayatri@example.com');
  const [password, setPassword] = useState('demo-password');
  const [error, setError] = useState('');
  if (isAuthed) return <Navigate to="/admin" replace />;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) { setError('Enter an email and a password to continue.'); return; }
    login(email.trim());
    navigate('/admin');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream/60 px-5 py-10">
      <form onSubmit={submit} className="card w-full max-w-md p-8" noValidate>
        <div className="flex items-center gap-3"><LogoMark size={34} /><h1 className="text-2xl">Admin sign in</h1></div>
        <p className="mt-3 rounded-xl bg-rose-soft/60 p-3 text-sm text-ink/80">Demo mode: any email and password will work. Real sign-in (Supabase Auth) comes later.</p>
        <div className="mt-6 space-y-4">
          <TextField label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField label="Password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} error={error} />
        </div>
        <Button type="submit" size="lg" className="mt-6 w-full">Sign in</Button>
        <a href="/" className="mt-4 block text-center text-sm text-burgundy underline underline-offset-2">Back to website</a>
      </form>
    </div>
  );
}
