(() => {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const status = document.querySelector('#contact-status');
  const button = document.querySelector('#contact-submit');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    button.disabled = true;
    button.textContent = 'Sending…';
    Kritrim.clearStatus(status);
    try {
      const result = await Kritrim.request('/api/contact', { method: 'POST', body: JSON.stringify(payload) });
      if (result.admin_email_sent && result.confirmation_email_sent) {
        Kritrim.setStatus(status, `Thank you. Your message has been sent and a confirmation email is on its way. Reference: ${result.reference}.`, 'success');
      } else {
        Kritrim.setStatus(status, `Your request has been saved. ${result.message} Reference: ${result.reference}.`, 'info');
      }
      form.reset();
    } catch (error) {
      Kritrim.setStatus(status, error.message || 'We could not submit your request. Please try again.', 'error');
    } finally {
      button.disabled = false;
      button.innerHTML = 'Send your request <span>↗</span>';
    }
  });
})();
