import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, LoaderCircle, LogIn, LogOut, UserPlus } from 'lucide-react';
import { authClient } from '../lib/neon-auth';
import { useLanguage } from '../i18n/LanguageContext';

type AuthUser = { name?: string | null; email?: string | null };

export function AccountSignup() {
  const { lang } = useLanguage();
  const french = lang === 'fr';
  const [mode, setMode] = useState<'signup' | 'signin'>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState<AuthUser | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    authClient.getSession().then(({ data }) => {
      if (active) setUser(data?.user ?? null);
    }).catch(() => {
      if (active) setUser(null);
    });
    return () => { active = false; };
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    setError('');
    try {
      if (mode === 'signup') {
        const result = await authClient.signUp.email({ name: name.trim(), email: email.trim(), password });
        if (result.error) throw new Error(result.error.message || 'Sign-up failed.');
      } else {
        const result = await authClient.signIn.email({ email: email.trim(), password });
        if (result.error) throw new Error(result.error.message || 'Sign-in failed.');
      }

      const sessionResult = await authClient.getSession();
      if (sessionResult.error) throw new Error(sessionResult.error.message || 'Could not read the current session.');
      setUser(sessionResult.data?.user ?? null);
      setPassword('');
      setMessage(
        sessionResult.data?.user
          ? (french ? 'Votre compte est connecté.' : 'Your account is signed in.')
          : (french ? 'Demande envoyée. Vérifiez votre e-mail si une confirmation est demandée.' : 'Request completed. Check your email if verification is required.')
      );
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : (french ? 'Une erreur est survenue. Réessayez.' : 'Something went wrong. Please try again.'));
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const result = await authClient.signOut();
      if (result.error) throw new Error(result.error.message || 'Sign-out failed.');
      setUser(null);
      setMessage(french ? 'Vous êtes déconnecté.' : 'You have signed out.');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Sign-out failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section aria-labelledby="community-account-title" className="mt-12 rounded-2xl border border-[#C49A45]/35 bg-[#0F2A20]/70 p-6 sm:p-8">
      <div className="grid gap-6 md:grid-cols-[1fr_minmax(280px,420px)] md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C989]">
            {french ? 'Restez connectés' : 'Stay connected'}
          </p>
          <h3 id="community-account-title" className="mt-2 font-serif text-2xl font-semibold text-white">
            {french ? 'Compte de la communauté' : 'Community account'}
          </h3>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#D7D2C6]">
            {french
              ? 'Créez un compte avec votre adresse e-mail pour accéder aux prochaines fonctionnalités communautaires.'
              : 'Create an account with your email address for future community features.'}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white p-5 text-[#1F2420] shadow-lg">
          {user ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[#143326]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <p className="font-semibold">{french ? 'Connecté' : 'Signed in'}</p>
              </div>
              <p className="text-sm text-[#5A615C]">{user.name || user.email}</p>
              <p className="break-all text-xs text-[#5A615C]">{user.email}</p>
              <button type="button" onClick={signOut} disabled={busy} className="inline-flex items-center gap-2 rounded-lg bg-[#143326] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1D4635] disabled:opacity-60">
                <LogOut className="h-4 w-4" aria-hidden="true" />
                {french ? 'Se déconnecter' : 'Sign out'}
              </button>
            </div>
          ) : (
            <>
              <div className="mb-4 flex rounded-lg bg-[#F1EEE7] p-1" aria-label={french ? 'Mode du compte' : 'Account mode'}>
                <button type="button" onClick={() => { setMode('signup'); setError(''); setMessage(''); }} aria-pressed={mode === 'signup'} className={`flex-1 rounded-md px-3 py-2 text-sm font-semibold transition-colors ${mode === 'signup' ? 'bg-white text-[#143326] shadow-sm' : 'text-[#5A615C]'}`}>
                  {french ? 'Créer un compte' : 'Sign up'}
                </button>
                <button type="button" onClick={() => { setMode('signin'); setError(''); setMessage(''); }} aria-pressed={mode === 'signin'} className={`flex-1 rounded-md px-3 py-2 text-sm font-semibold transition-colors ${mode === 'signin' ? 'bg-white text-[#143326] shadow-sm' : 'text-[#5A615C]'}`}>
                  {french ? 'Se connecter' : 'Sign in'}
                </button>
              </div>
              <form onSubmit={submit} className="space-y-3">
                {mode === 'signup' ? (
                  <label className="block text-sm font-medium">
                    {french ? 'Nom' : 'Name'}
                    <input required autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} className="mt-1 w-full rounded-lg border border-[#D8D2C6] px-3 py-2.5 text-sm outline-none focus:border-[#8B681F]" />
                  </label>
                ) : null}
                <label className="block text-sm font-medium">
                  {french ? 'Adresse e-mail' : 'Email address'}
                  <input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1 w-full rounded-lg border border-[#D8D2C6] px-3 py-2.5 text-sm outline-none focus:border-[#8B681F]" />
                </label>
                <label className="block text-sm font-medium">
                  {french ? 'Mot de passe' : 'Password'}
                  <input required type="password" minLength={8} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={password} onChange={(event) => setPassword(event.target.value)} className="mt-1 w-full rounded-lg border border-[#D8D2C6] px-3 py-2.5 text-sm outline-none focus:border-[#8B681F]" />
                  {mode === 'signup' ? <span className="mt-1 block text-xs text-[#68716A]">{french ? '8 caractères minimum.' : 'At least 8 characters.'}</span> : null}
                </label>
                <button type="submit" disabled={busy} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#143326] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4635] disabled:cursor-not-allowed disabled:opacity-60">
                  {busy ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> : mode === 'signup' ? <UserPlus className="h-4 w-4" aria-hidden="true" /> : <LogIn className="h-4 w-4" aria-hidden="true" />}
                  {busy ? (french ? 'Veuillez patienter…' : 'Please wait…') : mode === 'signup' ? (french ? 'Créer mon compte' : 'Create account') : (french ? 'Se connecter' : 'Sign in')}
                </button>
              </form>
            </>
          )}
          {message ? <p role="status" className="mt-3 text-sm text-[#1D6844]">{message}</p> : null}
          {error ? <p role="alert" className="mt-3 text-sm text-red-700">{error}</p> : null}
        </div>
      </div>
    </section>
  );
}
