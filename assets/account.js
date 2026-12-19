(() => {
  const registerForm = document.querySelector('#register-form');
  if (!registerForm) return;
  const loginForm = document.querySelector('#login-form');
  const authStatus = document.querySelector('#auth-status');
  const authPanel = document.querySelector('#auth-panel');
  const welcomePanel = document.querySelector('#signed-in-panel');
  const title = document.querySelector('#auth-title');
  const description = document.querySelector('#auth-description');
  const registerTab = document.querySelector('#show-register');
  const loginTab = document.querySelector('#show-login');

  function switchMode(mode) {
    const registering = mode === 'register';
    registerForm.hidden = !registering;
    loginForm.hidden = registering;
    registerTab.classList.toggle('active', registering);
    loginTab.classList.toggle('active', !registering);
    registerTab.setAttribute('aria-selected', String(registering));
    loginTab.setAttribute('aria-selected', String(!registering));
    title.textContent = registering ? 'Welcome to Kritrim.' : 'Welcome back.';
    description.textContent = registering ? 'Create an account to share ideas, join the Dev Zone, and help shape what we build next.' : 'Sign in to continue the conversation and explore the community.';
    Kritrim.clearStatus(authStatus);
  }
  registerTab.addEventListener('click', () => switchMode('register'));
  loginTab.addEventListener('click', () => switchMode('login'));

  async function showUser() {
    try {
      const data = await Kritrim.request('/api/auth/me');
      authPanel.hidden = true;
      welcomePanel.hidden = false;
      document.querySelector('#signed-in-copy').textContent = `You are signed in as ${data.user.name} (${data.user.email}).`;
    } catch { /* visitor is not signed in */ }
  }
  registerForm.addEventListener('submit', event => submitAuth(event, registerForm, '/api/auth/register', document.querySelector('#register-submit')));
  loginForm.addEventListener('submit', event => submitAuth(event, loginForm, '/api/auth/login', document.querySelector('#login-submit')));
  async function submitAuth(event, form, endpoint, button) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const payload = Object.fromEntries(new FormData(form).entries());
    button.disabled = true;
    button.textContent = endpoint.endsWith('register') ? 'Creating account…' : 'Signing in…';
    Kritrim.clearStatus(authStatus);
    try {
      await Kritrim.request(endpoint, { method: 'POST', body: JSON.stringify(payload) });
      location.href = 'dev-zone.html';
    } catch (error) {
      Kritrim.setStatus(authStatus, error.message, 'error');
    } finally {
      button.disabled = false;
      button.textContent = endpoint.endsWith('register') ? 'Create your account ↗' : 'Sign in ↗';
    }
  }
  document.querySelector('#signout-button').addEventListener('click', async () => {
    try { await Kritrim.request('/api/auth/logout', { method: 'POST', body: '{}' }); location.reload(); }
    catch (error) { Kritrim.setStatus(document.querySelector('#signout-status'), error.message, 'error'); }
  });
  showUser();
})();
