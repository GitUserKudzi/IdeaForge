import { IdeaForgeAPI, IdeaForgeAPIError } from './api.js';

/* ------------------------------------------------------------------ *
 * Config
 * ------------------------------------------------------------------ */
// Point this at wherever the backend is actually running.
const API_BASE_URL = 'http://localhost:8000';
const api = new IdeaForgeAPI(API_BASE_URL);

/* ------------------------------------------------------------------ *
 * Icons (injected once at startup, replacing the ${I.x} placeholders
 * left in index.html so the markup stays readable).
 * ------------------------------------------------------------------ */
const ICONS = {
  grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="14" y2="18"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>',
  logout:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',
  chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09A1.65 1.65 0 0 0 15 4.6a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9-6.2-3.3-6.2 3.3 1.2-6.9-5-4.9 6.9-1z"/></svg>',
  archive:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/><line x1="10" y1="13" x2="14" y2="13"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 20 7"/><path d="M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="8 12.5 10.8 15.3 16 9.5"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
  seal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-2.6L17 22l-1.5-8"/></svg>'
};

function injectIcons() {
  document.body.innerHTML = document.body.innerHTML.replace(/\$\{I\.(\w+)\}/g, (m, k) => ICONS[k] || '');
}

/* ------------------------------------------------------------------ *
 * Small helpers
 * ------------------------------------------------------------------ */
function escapeHtml(str) {
  const d = document.createElement('div');
  d.textContent = str == null ? '' : String(str);
  return d.innerHTML;
}

function initials(name) {
  if (!name) return '??';
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || name.slice(0, 2).toUpperCase();
}

function timeAgo(dateStr) {
  const then = new Date(dateStr).getTime();
  if (Number.isNaN(then)) return '';
  const diffMs = Date.now() - then;
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min${mins === 1 ? '' : 's'} ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hour${hrs === 1 ? '' : 's'} ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`;
  const weeks = Math.floor(days / 7);
  if (weeks < 5) return `${weeks} week${weeks === 1 ? '' : 's'} ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months === 1 ? '' : 's'} ago`;
  const years = Math.floor(days / 365);
  return `${years} year${years === 1 ? '' : 's'} ago`;
}

function categoryLabel(cat) {
  return cat ? cat.charAt(0).toUpperCase() + cat.slice(1) : 'Other';
}

function statusBadge(status) {
  const map = {
    active: ['b-active', 'Active'],
    pinned: ['b-pinned', 'Pinned'],
    archived: ['b-archived', 'Archived'],
    deleted: ['b-deleted', 'Deleted'],
  };
  const [cls, label] = map[status] || ['b-active', 'Active'];
  return `<span class="badge ${cls}">${label}</span>`;
}

function showError(el, message) {
  if (!el) return;
  el.textContent = message;
  el.style.display = message ? 'block' : 'none';
}

/* ------------------------------------------------------------------ *
 * App state
 * ------------------------------------------------------------------ */
const state = {
  user: null,          // { id, email, name, role }
  posts: [],           // enriched PostListItem[] (with .status where fetchable)
  votedIds: new Set(), // session-only: post ids this browser tab has upvoted
  currentDetail: null, // { scope: 'e'|'a', post: PostDetail }
};

const TOKEN_KEY = 'ideaforge_token';
const USER_KEY = 'ideaforge_user';

/* ------------------------------------------------------------------ *
 * Session persistence (localStorage — this is a real standalone site,
 * not a sandboxed preview, so persisting login across reloads is the
 * expected, correct behavior here).
 * ------------------------------------------------------------------ */
function saveSession(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}
function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}
function restoreSession() {
  const token = localStorage.getItem(TOKEN_KEY);
  const userRaw = localStorage.getItem(USER_KEY);
  if (!token || !userRaw) return false;
  try {
    const user = JSON.parse(userRaw);
    api.setToken(token);
    state.user = user;
    return true;
  } catch {
    clearSession();
    return false;
  }
}

/* ------------------------------------------------------------------ *
 * Navigation (screen + view switching — same behavior as the
 * clickable prototype, now driven by real auth state)
 * ------------------------------------------------------------------ */
const eLabels = { 'e-dashboard':'Dashboard','e-feed':'Idea feed','e-submit':'Submit idea','e-detail':'Idea details','e-notifications':'Notifications','e-profile':'Profile' };
const aLabels = { 'a-dashboard':'Dashboard','a-feed':'All ideas','a-detail':'Idea details','a-approved':'Approved projects','a-panel':'Admin panel' };

function enterApp(which) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  if (which === 'login') {
    state.user = null;
    api.clearToken();
    clearSession();
    document.getElementById('screen-login').classList.add('active');
    return;
  }
  if (which === 'employee') {
    document.getElementById('screen-employee').classList.add('active');
    applyUserChrome('employee');
    openView('e-dashboard');
    loadPosts();
  }
  if (which === 'admin') {
    document.getElementById('screen-admin').classList.add('active');
    applyUserChrome('admin');
    openView('a-dashboard');
    loadPosts();
  }
}
window.enterApp = enterApp; // used by the inline onclick="enterApp('login')" on the logout buttons

function openView(name) {
  const isAdmin = name.startsWith('a-');
  const scope = isAdmin ? document.getElementById('screen-admin') : document.getElementById('screen-employee');
  scope.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById('v-' + name);
  if (target) target.classList.add('active');
  scope.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === name));
  const crumbEl = scope.querySelector(isAdmin ? '.a-crumb' : '.e-crumb');
  if (crumbEl) crumbEl.textContent = (isAdmin ? aLabels : eLabels)[name] || name;
  window.scrollTo(0, 0);

  // refresh data whenever a data-driven view is (re)opened
  if (['e-dashboard', 'e-feed', 'a-dashboard', 'a-feed', 'a-panel'].includes(name)) {
    loadPosts();
  }
}

function wireNav() {
  document.querySelectorAll('[data-view]').forEach(b => {
    b.addEventListener('click', () => openView(b.dataset.view));
  });
}

function applyUserChrome(role) {
  if (!state.user) return;
  const initialsText = initials(state.user.name);
  document.querySelectorAll('.screen.active .avatar').forEach(a => { a.textContent = initialsText; });
  if (role === 'employee') {
    const greeting = document.querySelector('#v-e-dashboard .page-title');
    if (greeting) greeting.textContent = `Good morning, ${state.user.name.split(' ')[0]}`;
    const avatar = document.querySelector('#e-comment-avatar');
    if (avatar) avatar.textContent = initialsText;
  }
}

/* ------------------------------------------------------------------ *
 * Data loading
 * ------------------------------------------------------------------ */
let loadingPosts = false;

async function loadPosts() {
  if (loadingPosts) return;
  loadingPosts = true;
  try {
    const posts = await api.listPosts();
    // Enrich with status by fetching each post's detail. GET /posts doesn't
    // return status (only active/pinned posts are returned at all), so this
    // is the only way to know which of the visible posts are pinned.
    const enriched = await Promise.all(posts.map(async (p) => {
      try {
        const detail = await api.getPost(p.id);
        return { ...p, status: detail.status };
      } catch {
        return { ...p, status: 'active' };
      }
    }));
    state.posts = enriched;
    renderAll();
  } catch (err) {
    console.error('Failed to load posts:', err);
    renderAll(err);
  } finally {
    loadingPosts = false;
  }
}

function renderAll(err) {
  renderFeed('e', document.getElementById('employee-feed-list'), err);
  renderFeed('a', document.getElementById('admin-feed-list'), err);
  renderDashboard(err);
  renderAdminDashboard(err);
  renderAdminPanelTable(err);
}

/* ------------------------------------------------------------------ *
 * Idea card + feed rendering (shared by employee + admin feeds)
 * ------------------------------------------------------------------ */
function filteredPosts(scope) {
  const searchEl = document.getElementById(scope === 'e' ? 'employee-search' : 'admin-search');
  const catEl = document.getElementById(scope === 'e' ? 'employee-category-filter' : 'admin-category-filter');
  const q = (searchEl?.value || '').trim().toLowerCase();
  const cat = catEl?.value || '';
  return state.posts.filter(p => {
    const matchesQ = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    const matchesCat = !cat || categoryLabel(p.category) === cat;
    return matchesQ && matchesCat;
  });
}

function ideaCardHtml(post, scope) {
  const voted = state.votedIds.has(post.id);
  return `
    <div class="idea-card" data-open-detail="${post.id}" data-scope="${scope}">
      <div class="vote-box${voted ? ' voted' : ''}"><div class="n">${post.upvotes}</div></div>
      <div style="flex:1">
        <div style="display:flex;justify-content:space-between;">
          <div class="idea-title">${escapeHtml(post.title)}</div>
          <div style="display:flex;gap:6px">
            <span class="cat">${escapeHtml(categoryLabel(post.category))}</span>
            ${post.status ? statusBadge(post.status) : ''}
          </div>
        </div>
        <p class="idea-desc">${escapeHtml(post.description.length > 140 ? post.description.slice(0, 140) + '…' : post.description)}</p>
        <div class="idea-meta"><span>${escapeHtml(post.author)}</span><span>&#183;</span><span>${timeAgo(post.createdAt)}</span></div>
        <button class="upvote-btn${voted ? ' voted' : ''}" data-vote="${post.id}" data-scope="${scope}">
          <span class="ic">${ICONS.up}</span><span class="label">${voted ? 'Upvoted' : 'Upvote'}</span><span class="count">${post.upvotes}</span>
        </button>
      </div>
    </div>`;
}

function renderFeed(scope, container, err) {
  if (!container) return;
  if (err) {
    container.innerHTML = `<div style="color:var(--red);font-size:13px;">Couldn't load ideas — is the backend running at ${API_BASE_URL}? (${escapeHtml(err.message || String(err))})</div>`;
    return;
  }
  const posts = filteredPosts(scope);
  if (posts.length === 0) {
    container.innerHTML = `<div style="font-size:13px;color:var(--faint);">No ideas match yet.</div>`;
    return;
  }
  container.innerHTML = posts.map(p => ideaCardHtml(p, scope)).join('');
  container.querySelectorAll('[data-open-detail]').forEach(card => {
    card.addEventListener('click', () => openDetail(card.dataset.scope, card.dataset.openDetail));
  });
  container.querySelectorAll('[data-vote]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      handleVote(btn.dataset.scope, btn.dataset.vote);
    });
  });
}

/* ------------------------------------------------------------------ *
 * Employee dashboard
 * ------------------------------------------------------------------ */
function renderDashboard(err) {
  const statIdeas = document.getElementById('stat-my-ideas');
  const statUpvotes = document.getElementById('stat-my-upvotes');
  const listEl = document.getElementById('my-ideas-list');
  if (!statIdeas || !listEl) return;

  if (err) {
    statIdeas.textContent = '–';
    statUpvotes.textContent = '–';
    listEl.innerHTML = `<div style="color:var(--red);font-size:13px;">Couldn't load your ideas.</div>`;
    return;
  }
  if (!state.user) return;

  const mine = state.posts.filter(p => p.author === state.user.name);
  statIdeas.textContent = mine.length;
  statUpvotes.textContent = mine.reduce((sum, p) => sum + (p.upvotes || 0), 0);

  if (mine.length === 0) {
    listEl.innerHTML = `<div style="font-size:13px;color:var(--faint);">You haven't submitted any ideas yet.</div>`;
    return;
  }
  listEl.innerHTML = mine.map(p => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-bottom:1px solid var(--border);cursor:pointer;" data-open-detail="${p.id}" data-scope="e">
      <div><div style="font-weight:600;font-size:13.5px;">${escapeHtml(p.title)}</div><div style="font-size:12px;color:var(--muted);">${escapeHtml(categoryLabel(p.category))} · ${p.upvotes} upvotes</div></div>
      ${p.status ? statusBadge(p.status) : ''}
    </div>`).join('');
  listEl.querySelectorAll('[data-open-detail]').forEach(row => {
    row.addEventListener('click', () => openDetail(row.dataset.scope, row.dataset.openDetail));
  });
}

/* ------------------------------------------------------------------ *
 * Admin dashboard + panel table
 * ------------------------------------------------------------------ */
function renderAdminDashboard(err) {
  const statTotal = document.getElementById('admin-stat-total');
  const statPinned = document.getElementById('admin-stat-pinned');
  const tbody = document.getElementById('admin-recent-table-body');
  if (!statTotal || !tbody) return;

  if (err) {
    statTotal.textContent = '–';
    statPinned.textContent = '–';
    tbody.innerHTML = `<tr><td colspan="5" style="color:var(--red);">Couldn't load ideas.</td></tr>`;
    return;
  }

  statTotal.textContent = state.posts.length;
  statPinned.textContent = state.posts.filter(p => p.status === 'pinned').length;

  if (state.posts.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="color:var(--faint);">No ideas yet.</td></tr>`;
    return;
  }
  const recent = [...state.posts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 6);
  tbody.innerHTML = recent.map(p => `
    <tr style="cursor:pointer;" data-open-detail="${p.id}" data-scope="a">
      <td>${escapeHtml(p.title)}</td>
      <td>${escapeHtml(p.author)}</td>
      <td>${escapeHtml(categoryLabel(p.category))}</td>
      <td>${p.upvotes}</td>
      <td>${statusBadge(p.status)}</td>
    </tr>`).join('');
  tbody.querySelectorAll('[data-open-detail]').forEach(row => {
    row.addEventListener('click', () => openDetail(row.dataset.scope, row.dataset.openDetail));
  });
}

function renderAdminPanelTable(err) {
  const tbody = document.getElementById('admin-panel-table-body');
  if (!tbody) return;
  if (err) {
    tbody.innerHTML = `<tr><td colspan="6" style="color:var(--red);">Couldn't load ideas.</td></tr>`;
    return;
  }
  if (state.posts.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="color:var(--faint);">No ideas yet.</td></tr>`;
    return;
  }
  const statuses = ['active', 'pinned', 'archived', 'deleted'];
  tbody.innerHTML = state.posts.map(p => `
    <tr>
      <td>${escapeHtml(p.title)}</td>
      <td>${escapeHtml(p.author)}</td>
      <td>${escapeHtml(categoryLabel(p.category))}</td>
      <td>${p.upvotes}</td>
      <td>${statusBadge(p.status)}</td>
      <td>
        <select class="status-select" data-panel-status="${p.id}">
          ${statuses.map(s => `<option value="${s}"${s === p.status ? ' selected' : ''}>${s.charAt(0).toUpperCase() + s.slice(1)}</option>`).join('')}
        </select>
      </td>
    </tr>`).join('');
  tbody.querySelectorAll('[data-panel-status]').forEach(sel => {
    sel.addEventListener('change', () => updateStatus(sel.dataset.panelStatus, sel.value, { fromPanel: true }));
  });
}

/* ------------------------------------------------------------------ *
 * Detail view (employee + admin share this — admin gets a moderation
 * panel too)
 * ------------------------------------------------------------------ */
async function openDetail(scope, postId) {
  openView(scope + '-detail');
  const mainEl = document.getElementById(scope + '-detail-main');
  const commentsEl = document.getElementById(scope + '-detail-comments');
  const countEl = document.getElementById(scope + '-detail-comment-count');
  if (mainEl) mainEl.innerHTML = `<div style="font-size:13px;color:var(--faint);">Loading…</div>`;
  if (commentsEl) commentsEl.innerHTML = '';

  try {
    const post = await api.getPost(postId);
    state.currentDetail = { scope, post };
    renderDetailMain(scope, post);
    renderDetailComments(scope, post);
    if (countEl) countEl.textContent = `Comments (${post.comments?.length || 0})`;

    if (scope === 'a') {
      const sel = document.getElementById('a-status-select');
      if (sel) sel.value = post.status;
      showError(document.getElementById('a-status-msg'), '');
    }
  } catch (err) {
    if (mainEl) mainEl.innerHTML = `<div style="color:var(--red);font-size:13px;">Couldn't load this idea (${escapeHtml(err.message || String(err))}).</div>`;
  }
}

function renderDetailMain(scope, post) {
  const mainEl = document.getElementById(scope + '-detail-main');
  if (!mainEl) return;
  const voted = state.votedIds.has(post.id);
  mainEl.innerHTML = `
    <div style="display:flex;gap:8px;margin-bottom:11px;">
      <span class="cat">${escapeHtml(categoryLabel(post.category))}</span>
      ${statusBadge(post.status)}
    </div>
    <h1 class="page-title" style="margin-bottom:7px;">${escapeHtml(post.title)}</h1>
    <div class="idea-meta" style="margin-bottom:18px;"><span>Submitted by ${escapeHtml(post.author)}</span><span>&#183;</span><span>${timeAgo(post.createdAt)}</span><span>&#183;</span><span>${post.upvotes} upvotes</span></div>
    <p style="font-size:14.5px;line-height:1.75;color:var(--ink);">${escapeHtml(post.description)}</p>
    <div style="display:flex;gap:10px;margin-top:20px;">
      <button class="upvote-btn${voted ? ' voted' : ''}" data-vote="${post.id}" data-scope="${scope}">
        <span class="ic">${ICONS.up}</span><span class="label">${voted ? 'Upvoted' : 'Upvote'}</span><span class="count">${post.upvotes}</span>
      </button>
    </div>`;
  mainEl.querySelector('[data-vote]')?.addEventListener('click', (e) => {
    handleVote(e.currentTarget.dataset.scope, e.currentTarget.dataset.vote);
  });
}

function renderDetailComments(scope, post) {
  const el = document.getElementById(scope + '-detail-comments');
  if (!el) return;
  const comments = post.comments || [];
  if (comments.length === 0) {
    el.innerHTML = `<div style="font-size:13px;color:var(--faint);">No comments yet.</div>`;
    return;
  }
  el.innerHTML = comments.map(c => `
    <div class="comment">
      <div class="c-avatar">${initials(c.author)}</div>
      <div><span class="c-name">${escapeHtml(c.author)}</span><span class="c-time">${timeAgo(c.createdAt)}</span><div class="c-text">${escapeHtml(c.text)}</div></div>
    </div>`).join('');
}

/* ------------------------------------------------------------------ *
 * Voting
 * ------------------------------------------------------------------ */
async function handleVote(scope, postId) {
  try {
    const { upvotes } = await api.toggleVote(postId);
    if (state.votedIds.has(postId)) state.votedIds.delete(postId);
    else state.votedIds.add(postId);

    const post = state.posts.find(p => p.id === postId);
    if (post) post.upvotes = upvotes;
    if (state.currentDetail?.post?.id === postId) {
      state.currentDetail.post.upvotes = upvotes;
      renderDetailMain(scope, state.currentDetail.post);
    }
    renderAll();
  } catch (err) {
    alert('Could not update your vote: ' + (err.message || err));
  }
}

/* ------------------------------------------------------------------ *
 * Comments
 * ------------------------------------------------------------------ */
async function handleAddComment(scope) {
  const textEl = document.getElementById(scope + '-detail-comment-text');
  const errEl = document.getElementById(scope === 'e' ? 'e-comment-error' : null);
  const text = (textEl?.value || '').trim();
  if (!state.currentDetail) return;
  if (!text) { showError(errEl, 'Write something before posting.'); return; }

  try {
    showError(errEl, '');
    await api.addComment(state.currentDetail.post.id, text);
    const refreshed = await api.getPost(state.currentDetail.post.id);
    state.currentDetail.post = refreshed;
    renderDetailComments(scope, refreshed);
    const countEl = document.getElementById(scope + '-detail-comment-count');
    if (countEl) countEl.textContent = `Comments (${refreshed.comments?.length || 0})`;
    if (textEl) textEl.value = '';
  } catch (err) {
    showError(errEl, err.message || 'Could not post your comment.');
  }
}

/* ------------------------------------------------------------------ *
 * Submit idea
 * ------------------------------------------------------------------ */
async function handleSubmitIdea() {
  const titleEl = document.getElementById('submit-title');
  const catEl = document.getElementById('submit-category');
  const descEl = document.getElementById('submit-description');
  const errEl = document.getElementById('submit-error');
  const btn = document.getElementById('submit-idea-btn');

  const title = titleEl.value.trim();
  const description = descEl.value.trim();
  const category = catEl.value.toLowerCase();

  if (!title || !description) {
    showError(errEl, 'Please fill in both a title and a description.');
    return;
  }

  btn.disabled = true;
  showError(errEl, '');
  try {
    await api.createPost(title, description, category);
    titleEl.value = '';
    descEl.value = '';
    catEl.selectedIndex = 0;
    openView('e-feed');
    await loadPosts();
  } catch (err) {
    showError(errEl, err.message || 'Could not submit your idea.');
  } finally {
    btn.disabled = false;
  }
}

/* ------------------------------------------------------------------ *
 * Admin: status moderation
 * ------------------------------------------------------------------ */
async function updateStatus(postId, status, { fromPanel = false } = {}) {
  try {
    await api.updatePostStatus(postId, status);
    if (!fromPanel) {
      const msgEl = document.getElementById('a-status-msg');
      showError(msgEl, '');
      msgEl.style.color = 'var(--moss)';
      msgEl.style.display = 'block';
      msgEl.textContent = 'Status updated.';
    }
    await loadPosts();
    if (state.currentDetail?.post?.id === postId) {
      openDetail('a', postId);
    }
  } catch (err) {
    if (!fromPanel) {
      const msgEl = document.getElementById('a-status-msg');
      msgEl.style.color = 'var(--red)';
      showError(msgEl, err.message || 'Could not update status.');
    } else {
      alert('Could not update status: ' + (err.message || err));
    }
  }
}

/* ------------------------------------------------------------------ *
 * Auth wiring
 * ------------------------------------------------------------------ */
function wireAuth() {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const showRegisterBtn = document.getElementById('show-register-btn');
  const showLoginBtn = document.getElementById('show-login-btn');
  const quickfillBtn = document.getElementById('quickfill-admin');

  showRegisterBtn?.addEventListener('click', () => {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
    showRegisterBtn.style.display = 'none';
    showLoginBtn.style.display = 'flex';
    document.getElementById('auth-toggle-divider').textContent = 'already have an account?';
  });
  showLoginBtn?.addEventListener('click', () => {
    registerForm.style.display = 'none';
    loginForm.style.display = 'block';
    showLoginBtn.style.display = 'none';
    showRegisterBtn.style.display = 'flex';
    document.getElementById('auth-toggle-divider').textContent = 'new here?';
  });

  quickfillBtn?.addEventListener('click', () => {
    document.getElementById('login-email').value = 'admin@smartzambia.gov.zm';
    document.getElementById('login-password').value = 'changeme123';
  });

  loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const errEl = document.getElementById('login-error');
    const btn = document.getElementById('login-submit-btn');
    showError(errEl, '');
    btn.disabled = true;
    try {
      const { token, user } = await api.login(email, password);
      state.user = user;
      saveSession(token, user);
      enterApp(user.role === 'admin' ? 'admin' : 'employee');
    } catch (err) {
      showError(errEl, err instanceof IdeaForgeAPIError ? err.message : String(err));
    } finally {
      btn.disabled = false;
    }
  });

  registerForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-password').value;
    const errEl = document.getElementById('register-error');
    const btn = document.getElementById('register-submit-btn');
    showError(errEl, '');
    btn.disabled = true;
    try {
      const { token, user } = await api.register(email, name, password);
      state.user = user;
      saveSession(token, user);
      enterApp(user.role === 'admin' ? 'admin' : 'employee');
    } catch (err) {
      showError(errEl, err instanceof IdeaForgeAPIError ? err.message : String(err));
    } finally {
      btn.disabled = false;
    }
  });
}

/* ------------------------------------------------------------------ *
 * Misc UI wiring (submit idea button, comment buttons, filters,
 * admin status-update button)
 * ------------------------------------------------------------------ */
function wireMisc() {
  document.getElementById('submit-idea-btn')?.addEventListener('click', handleSubmitIdea);
  document.getElementById('e-detail-comment-submit')?.addEventListener('click', () => handleAddComment('e'));
  document.getElementById('a-status-update-btn')?.addEventListener('click', () => {
    const sel = document.getElementById('a-status-select');
    if (state.currentDetail?.post) updateStatus(state.currentDetail.post.id, sel.value, { fromPanel: false });
  });

  ['employee-search', 'employee-category-filter'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => renderFeed('e', document.getElementById('employee-feed-list')));
  });
  ['admin-search', 'admin-category-filter'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => renderFeed('a', document.getElementById('admin-feed-list')));
  });
}

/* ------------------------------------------------------------------ *
 * Boot
 * ------------------------------------------------------------------ */
function boot() {
  injectIcons();
  wireNav();
  wireAuth();
  wireMisc();

  if (restoreSession()) {
    enterApp(state.user.role === 'admin' ? 'admin' : 'employee');
  }
}

document.addEventListener('DOMContentLoaded', boot);
