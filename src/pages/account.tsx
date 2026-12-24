import { useEffect, useState, type FormEvent } from 'react';
import { mountPage } from '../lib/mount';
import { Shell } from '../components/Layout';
import { request } from '../lib/api';
import logo from '../assets/logo.svg';

type Mode = 'register' | 'login';
type User = { name: string; email: string };
type Status = { type: 'error'; text: string } | null;

const COPY: Record<Mode, { title: string; description: string }> = {
  register: { title: 'Welcome to Kritrim.', description: 'Create an account to share ideas, join the Dev Zone, and help shape what we build next.' },
  login: { title: 'Welcome back.', description: 'Sign in to continue the conversation and explore the community.' },
};

function AccountPage() {
  const [mode, setMode] = useState<Mode>('register');
  const [user, setUser] = useState<User | null>(null);
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status>(null);
  const [signOutStatus, setSignOutStatus] = useState<Status>(null);

  useEffect(() => {
    request<{ user: User }>('/api/auth/me')
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setChecked(true));
  }, []);

  const switchMode = (next: Mode) => {
    setMode(next);
    setStatus(null);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const payload = Object.fromEntries(new FormData(form).entries());
    const endpoint = mode === 'register' ? '/api/auth/register' : '/api/auth/login';
    setBusy(true);
    setStatus(null);
    try {
      await request(endpoint, { method: 'POST', body: JSON.stringify(payload) });
      location.href = 'dev-zone.html';
    } catch (error) {
      setStatus({ type: 'error', text: error instanceof Error ? error.message : 'Something went wrong.' });
      setBusy(false);
    }
  };

  const signOut = async () => {
    setSignOutStatus(null);
    try {
      await request('/api/auth/logout', { method: 'POST', body: '{}' });
      location.reload();
    } catch (error) {
      setSignOutStatus({ type: 'error', text: error instanceof Error ? error.message : 'Sign out failed.' });
    }
  };

  const copy = COPY[mode];
  const registering = mode === 'register';

  return (
    <Shell current="account.html">
      <section className="account-section">
        <div className="container" style={{ display: 'grid', placeItems: 'center' }}>
          <div className="account-card" id="account-card">
            <a className="brand" href="index.html">
              <img src={logo} alt="" width={42} height={42} />
              <span className="brand-word">
                Kritrim<small>Private by design</small>
              </span>
            </a>

            {checked && user ? (
              <div className="account-welcome" id="signed-in-panel">
                <div className="welcome-icon">✳</div>
                <h1>You’re signed in.</h1>
                <p id="signed-in-copy" style={{ color: 'var(--muted)', fontSize: 13 }}>
                  You are signed in as {user.name} ({user.email}).
                </p>
                <a className="btn btn-primary" href="dev-zone.html">Enter Dev Zone <span>↗</span></a>
                <button type="button" className="btn btn-quiet" id="signout-button" style={{ width: '100%', marginTop: 10 }} onClick={signOut}>
                  Sign out
                </button>
                {signOutStatus && <div id="signout-status" className="form-status error">{signOutStatus.text}</div>}
              </div>
            ) : (
              <div id="auth-panel">
                <h1 id="auth-title">{copy.title}</h1>
                <p id="auth-description">{copy.description}</p>
                <div className="auth-switch" role="tablist" aria-label="Account action">
                  <button type="button" className={registering ? 'active' : ''} id="show-register" role="tab" aria-selected={registering} onClick={() => switchMode('register')}>
                    Create account
                  </button>
                  <button type="button" className={!registering ? 'active' : ''} id="show-login" role="tab" aria-selected={!registering} onClick={() => switchMode('login')}>
                    Sign in
                  </button>
                </div>

                {registering ? (
                  <form className="auth-form" id="register-form" onSubmit={submit}>
                    <div className="field">
                      <label htmlFor="register-name">Your name</label>
                      <input id="register-name" name="name" autoComplete="name" required minLength={2} maxLength={70} placeholder="Full name" />
                    </div>
                    <div className="field">
                      <label htmlFor="register-email">Email address</label>
                      <input id="register-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
                    </div>
                    <div className="field">
                      <label htmlFor="register-password">Password</label>
                      <input id="register-password" name="password" type="password" autoComplete="new-password" required minLength={10} maxLength={128} placeholder="At least 10 characters" />
                      <small>Use at least 10 characters. Avoid reusing a password from another service.</small>
                    </div>
                    <button className="btn btn-primary" type="submit" id="register-submit" disabled={busy}>
                      {busy ? 'Creating account…' : <>Create your account <span>↗</span></>}
                    </button>
                  </form>
                ) : (
                  <form className="auth-form" id="login-form" onSubmit={submit}>
                    <div className="field">
                      <label htmlFor="login-email">Email address</label>
                      <input id="login-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
                    </div>
                    <div className="field">
                      <label htmlFor="login-password">Password</label>
                      <input id="login-password" name="password" type="password" autoComplete="current-password" required maxLength={128} placeholder="Your password" />
                    </div>
                    <button className="btn btn-primary" type="submit" id="login-submit" disabled={busy}>
                      {busy ? 'Signing in…' : <>Sign in <span>↗</span></>}
                    </button>
                  </form>
                )}

                {status && (
                  <div id="auth-status" className={`form-status ${status.type}`} role="status" aria-live="polite">
                    {status.text}
                  </div>
                )}
                <p className="auth-terms">
                  By creating an account, you agree to use the community respectfully. Read the <a href="privacy.html" style={{ color: 'var(--gold)' }}>privacy notice</a>. Do not post private information, credentials, or content you do not have permission to share.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </Shell>
  );
}

mountPage(<AccountPage />);
