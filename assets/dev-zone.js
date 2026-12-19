(() => {
  const guest = document.querySelector('#dev-guest');
  const app = document.querySelector('#dev-app');
  if (!guest || !app) return;
  const postList = document.querySelector('#post-list');
  const sortSelect = document.querySelector('#post-sort');
  const postForm = document.querySelector('#post-form');
  const postBody = document.querySelector('#post-body');
  const postCount = document.querySelector('#post-count');
  const postStatus = document.querySelector('#post-status');
  const emojiList = ['😇', '🫡', '😵‍💫', '😵'];
  let currentUser = null;

  const initials = name => String(name || '?').trim().slice(0, 1).toUpperCase();
  const dateLabel = value => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
  };

  async function start() {
    try {
      const data = await Kritrim.request('/api/auth/me');
      currentUser = data.user;
      guest.hidden = true;
      app.hidden = false;
      document.querySelector('#compose-name').textContent = currentUser.name;
      document.querySelector('#compose-avatar').textContent = initials(currentUser.name);
      await loadPosts();
    } catch {
      guest.hidden = false;
      app.hidden = true;
    }
  }

  async function loadPosts() {
    postList.innerHTML = '<div class="empty-state">Loading community ideas…</div>';
    try {
      const data = await Kritrim.request(`/api/dev/posts?sort=${encodeURIComponent(sortSelect.value)}`);
      if (!data.posts.length) {
        postList.innerHTML = '<div class="empty-state"><strong>The board is quiet — for now.</strong>Share the first idea and start a useful conversation.</div>';
        return;
      }
      postList.innerHTML = data.posts.map(renderPost).join('');
    } catch (error) {
      postList.innerHTML = `<div class="empty-state"><strong>We couldn’t load the board.</strong>${Kritrim.escapeHtml(error.message)}</div>`;
    }
  }

  function renderPost(post) {
    const counts = post.reaction_counts || {};
    const reactionButtons = emojiList.map(emoji => {
      const count = counts[emoji] || 0;
      const active = post.my_reaction === emoji;
      return `<button type="button" class="reaction-button ${active ? 'active' : ''}" data-reaction="${emoji}" data-post-id="${post.id}" aria-pressed="${active}"><span>${emoji}</span>${count}</button>`;
    }).join('');
    const comments = (post.comments || []).map(comment => `
      <div class="comment-item"><div class="user-avatar">${Kritrim.escapeHtml(initials(comment.author))}</div><div class="comment-content"><strong>${Kritrim.escapeHtml(comment.author)}</strong><time>${Kritrim.escapeHtml(dateLabel(comment.created_at))}</time><p>${Kritrim.escapeHtml(comment.body)}</p></div></div>`).join('');
    return `<article class="post-card" data-post-card="${post.id}">
      <div class="post-header"><div class="user-avatar">${Kritrim.escapeHtml(initials(post.author))}</div><div><div class="post-author">${Kritrim.escapeHtml(post.author)}</div><div class="post-date">${Kritrim.escapeHtml(dateLabel(post.created_at))}</div></div></div>
      <div class="post-body">${Kritrim.escapeHtml(post.body)}</div>
      <div class="post-actions">${reactionButtons}<button type="button" class="reaction-button comment-toggle" data-comment-toggle="${post.id}">Comment · ${post.comment_count}</button></div>
      <div class="comments-area" id="comments-${post.id}">
        ${comments || '<p style="color:var(--subtle);font-size:11px;margin:0 0 10px">No comments yet. Start the discussion.</p>'}
        <form class="comment-form" data-comment-form="${post.id}"><input type="text" name="body" maxlength="600" minlength="2" required placeholder="Add a thoughtful comment…" aria-label="Write a comment"><button type="submit">Reply</button></form>
      </div>
    </article>`;
  }

  postBody.addEventListener('input', () => { postCount.textContent = String(postBody.value.length); });
  postForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!postForm.reportValidity()) return;
    const button = document.querySelector('#post-submit');
    button.disabled = true;
    Kritrim.clearStatus(postStatus);
    try {
      await Kritrim.request('/api/dev/posts', { method: 'POST', body: JSON.stringify({ body: postBody.value }) });
      postForm.reset(); postCount.textContent = '0';
      sortSelect.value = 'recent';
      await loadPosts();
      Kritrim.setStatus(postStatus, 'Your idea is now on the board.', 'success');
    } catch (error) {
      Kritrim.setStatus(postStatus, error.message, 'error');
    } finally { button.disabled = false; }
  });

  sortSelect.addEventListener('change', loadPosts);
  postList.addEventListener('click', async event => {
    const reaction = event.target.closest('[data-reaction]');
    if (reaction) {
      reaction.disabled = true;
      try {
        await Kritrim.request(`/api/dev/posts/${reaction.dataset.postId}/reactions`, { method: 'POST', body: JSON.stringify({ emoji: reaction.dataset.reaction }) });
        await loadPosts();
      } catch (error) { window.alert(error.message); }
      return;
    }
    const toggle = event.target.closest('[data-comment-toggle]');
    if (toggle) {
      const box = document.querySelector(`#comments-${toggle.dataset.commentToggle}`);
      if (box) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  postList.addEventListener('submit', async event => {
    const form = event.target.closest('[data-comment-form]');
    if (!form) return;
    event.preventDefault();
    if (!form.reportValidity()) return;
    const input = form.elements.body;
    const button = form.querySelector('button');
    button.disabled = true;
    try {
      await Kritrim.request(`/api/dev/posts/${form.dataset.commentForm}/comments`, { method: 'POST', body: JSON.stringify({ body: input.value }) });
      await loadPosts();
    } catch (error) { window.alert(error.message); }
    finally { button.disabled = false; }
  });
  start();
})();
