import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { mountPage } from '../lib/mount';
import { Shell } from '../components/Layout';
import { request } from '../lib/api';

type User = { name: string; email: string };
type Comment = { id: number; author: string; body: string; created_at: string };
type Post = {
  id: number;
  author: string;
  body: string;
  created_at: string;
  reaction_counts: Record<string, number>;
  my_reaction: string | null;
  comment_count: number;
  comments: Comment[];
};
type Sort = 'recent' | 'popular' | 'commented';

const EMOJI = ['😇', '🫡', '😵‍💫', '😵'];
const initials = (name: string) => String(name || '?').trim().slice(0, 1).toUpperCase();
const dateLabel = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
};

function DevZonePage() {
  const [checking, setChecking] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>('recent');
  const [draft, setDraft] = useState('');
  const [postBusy, setPostBusy] = useState(false);
  const [postStatus, setPostStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [commentDrafts, setCommentDrafts] = useState<Record<number, string>>({});

  const loadPosts = useCallback(async (nextSort: Sort) => {
    setLoadError(null);
    try {
      const data = await request<{ posts: Post[] }>(`/api/dev/posts?sort=${encodeURIComponent(nextSort)}`);
      setPosts(data.posts);
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : 'Could not load posts.');
    }
  }, []);

  useEffect(() => {
    request<{ user: User }>('/api/auth/me')
      .then(async (data) => {
        setUser(data.user);
        await loadPosts('recent');
      })
      .catch(() => setUser(null))
      .finally(() => setChecking(false));
  }, [loadPosts]);

  const changeSort = (next: Sort) => {
    setSort(next);
    loadPosts(next);
  };

  const publish = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setPostBusy(true);
    setPostStatus(null);
    try {
      await request('/api/dev/posts', { method: 'POST', body: JSON.stringify({ body: draft }) });
      setDraft('');
      setSort('recent');
      await loadPosts('recent');
      setPostStatus({ type: 'success', text: 'Your idea is now on the board.' });
    } catch (error) {
      setPostStatus({ type: 'error', text: error instanceof Error ? error.message : 'Could not publish.' });
    } finally {
      setPostBusy(false);
    }
  };

  const react = async (postId: number, emoji: string) => {
    try {
      await request(`/api/dev/posts/${postId}/reactions`, { method: 'POST', body: JSON.stringify({ emoji }) });
      await loadPosts(sort);
    } catch (error) {
      window.alert(error instanceof Error ? error.message : 'Could not react.');
    }
  };

  const comment = async (event: FormEvent<HTMLFormElement>, postId: number) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    try {
      await request(`/api/dev/posts/${postId}/comments`, { method: 'POST', body: JSON.stringify({ body: commentDrafts[postId] ?? '' }) });
      setCommentDrafts((drafts) => ({ ...drafts, [postId]: '' }));
      await loadPosts(sort);
    } catch (error) {
      window.alert(error instanceof Error ? error.message : 'Could not comment.');
    }
  };

  return (
    <Shell current="dev-zone.html">
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <span>Kritrim</span>
            <span>/</span>
            <span>Dev Zone</span>
          </div>
          <span className="eyebrow">The community workshop</span>
          <h1 className="display-title">
            Ideas become better <span className="gradient-text">when shared.</span>
          </h1>
          <p className="lead">
            A place for Kritrim members to post small ideas, react to suggestions, and discuss future projects. Help us decide what deserves to be built next.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          {!checking && !user && (
            <div className="empty-state" id="dev-guest">
              <strong>Join the conversation.</strong>
              Sign in or create a Kritrim account to read, post, react, and comment in the Dev Zone.
              <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginTop: 18 }}>
                <a className="btn btn-primary" href="account.html">Create an account</a>
                <a className="btn btn-secondary" href="account.html">Sign in</a>
              </div>
            </div>
          )}

          {user && (
            <div className="dev-layout" id="dev-app">
              <div className="dev-main-column">
                <div className="compose-box">
                  <div className="compose-top">
                    <div className="user-avatar" id="compose-avatar">{initials(user.name)}</div>
                    <div>
                      <strong id="compose-name">{user.name}</strong>
                      <small>Share an idea for a future project</small>
                    </div>
                  </div>
                  <form id="post-form" onSubmit={publish}>
                    <textarea id="post-body" name="body" maxLength={1200} minLength={3} required placeholder="What should Kritrim build, improve, or explore next?" value={draft} onChange={(event) => setDraft(event.target.value)} />
                    <div className="compose-bottom">
                      <small><span id="post-count">{draft.length}</span> / 1,200 characters</small>
                      <button className="btn btn-primary" type="submit" id="post-submit" disabled={postBusy}>
                        Publish idea <span>↗</span>
                      </button>
                    </div>
                    {postStatus && <div className={`form-status ${postStatus.type}`} id="post-status">{postStatus.text}</div>}
                  </form>
                </div>

                <div className="dev-toolbar">
                  <h2>Community ideas</h2>
                  <label>
                    <span className="eyebrow" style={{ marginRight: 8 }}>Sort by</span>
                    <select className="sort-select" id="post-sort" value={sort} onChange={(event) => changeSort(event.target.value as Sort)}>
                      <option value="recent">Most recent posts</option>
                      <option value="popular">Most popular posts</option>
                      <option value="commented">Most commented posts</option>
                    </select>
                  </label>
                </div>

                <div className="post-list" id="post-list">
                  {loadError && (
                    <div className="empty-state"><strong>We couldn’t load the board.</strong>{loadError}</div>
                  )}
                  {!loadError && posts === null && <div className="empty-state">Loading community ideas…</div>}
                  {!loadError && posts && posts.length === 0 && (
                    <div className="empty-state"><strong>The board is quiet — for now.</strong>Share the first idea and start a useful conversation.</div>
                  )}
                  {posts?.map((post) => (
                    <article key={post.id} className="post-card">
                      <div className="post-header">
                        <div className="user-avatar">{initials(post.author)}</div>
                        <div>
                          <div className="post-author">{post.author}</div>
                          <div className="post-date">{dateLabel(post.created_at)}</div>
                        </div>
                      </div>
                      <div className="post-body">{post.body}</div>
                      <div className="post-actions">
                        {EMOJI.map((emoji) => {
                          const active = post.my_reaction === emoji;
                          return (
                            <button key={emoji} type="button" className={`reaction-button ${active ? 'active' : ''}`} aria-pressed={active} onClick={() => react(post.id, emoji)}>
                              <span>{emoji}</span>
                              {post.reaction_counts[emoji] || 0}
                            </button>
                          );
                        })}
                        <span className="reaction-button comment-toggle">Comment · {post.comment_count}</span>
                      </div>
                      <div className="comments-area">
                        {post.comments.length === 0 && (
                          <p style={{ color: 'var(--subtle)', fontSize: 11, margin: '0 0 10px' }}>No comments yet. Start the discussion.</p>
                        )}
                        {post.comments.map((item) => (
                          <div key={item.id} className="comment-item">
                            <div className="user-avatar">{initials(item.author)}</div>
                            <div className="comment-content">
                              <strong>{item.author}</strong>
                              <time>{dateLabel(item.created_at)}</time>
                              <p>{item.body}</p>
                            </div>
                          </div>
                        ))}
                        <form className="comment-form" onSubmit={(event) => comment(event, post.id)}>
                          <input
                            type="text"
                            name="body"
                            maxLength={600}
                            minLength={2}
                            required
                            placeholder="Add a thoughtful comment…"
                            aria-label="Write a comment"
                            value={commentDrafts[post.id] ?? ''}
                            onChange={(event) => setCommentDrafts((drafts) => ({ ...drafts, [post.id]: event.target.value }))}
                          />
                          <button type="submit">Reply</button>
                        </form>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <aside className="dev-sidebar">
                <div className="sidebar-card">
                  <span className="eyebrow">A good place to start</span>
                  <h3>Build in the open.</h3>
                  <p>Share a clear suggestion, explain the problem it solves, and add context that helps others build on the idea.</p>
                </div>
                <div className="sidebar-card">
                  <h3>Community reactions</h3>
                  <div className="emoji-legend">
                    <span><b>😇</b> I like this direction</span>
                    <span><b>🫡</b> I support this idea</span>
                    <span><b>😵‍💫</b> This needs more thought</span>
                    <span><b>😵</b> This could be challenging</span>
                  </div>
                  <p style={{ marginTop: 12 }}>One reaction per member per post. Select the same emoji again to remove your reaction.</p>
                </div>
                <div className="sidebar-card">
                  <h3>Community guidelines</h3>
                  <ul>
                    <li>Keep feedback constructive and respectful.</li>
                    <li>Do not share passwords, private data, or confidential material.</li>
                    <li>Post ideas you have permission to share.</li>
                    <li>Discuss the idea, not the person.</li>
                  </ul>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </Shell>
  );
}

mountPage(<DevZonePage />);
