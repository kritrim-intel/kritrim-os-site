(() => {
  const cards = [...document.querySelectorAll('[data-download]')];
  if (!cards.length) return;
  fetch('assets/download-links.json', { cache: 'no-store' }).then(response => {
    if (!response.ok) throw new Error('Download manifest unavailable');
    return response.json();
  }).then(links => {
    cards.forEach(card => {
      const key = card.dataset.download;
      const url = typeof links[key] === 'string' ? links[key].trim() : '';
      const label = card.querySelector('.platform-action-label');
      if (url && /^https:\/\//i.test(url) || url && url.startsWith('/')) {
        card.href = url;
        card.classList.remove('is-unavailable');
        card.removeAttribute('aria-disabled');
        if (/^https:\/\//i.test(url)) { card.target = '_blank'; card.rel = 'noopener noreferrer'; }
        if (label) label.textContent = key === 'web' ? 'Open Ki Web' : 'Download Ki';
      } else {
        card.href = '#download-note';
        card.classList.add('is-unavailable');
        card.setAttribute('aria-disabled', 'true');
        if (label) label.textContent = 'Release link pending';
      }
    });
  }).catch(() => {});
  cards.forEach(card => card.addEventListener('click', event => {
    if (card.getAttribute('aria-disabled') === 'true') {
      event.preventDefault();
      document.querySelector('#download-note')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const note = document.querySelector('#download-note');
      if (note) note.setAttribute('aria-label', `${card.querySelector('h3')?.textContent || 'This'} release link is not available yet. Check back after the Ki build is published.`);
    }
  }));
})();
