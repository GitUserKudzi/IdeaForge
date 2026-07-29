/**
 * IdeaForge API client
 * -----------------------------------------------------------------------
 * Thin fetch() wrapper around the IdeaForge FastAPI backend. Matches the
 * exact contract in app/api/*.py and app/schemas/*.py:
 *
 *   POST   /auth/register        { email, name, password }        -> { token, user }
 *   POST   /auth/login           { email, password }               -> { token, user }
 *   GET    /posts                                                  -> [ PostListItem ]
 *   POST   /posts                { title, description, category }  -> PostListItem   (auth)
 *   GET    /posts/:id                                               -> PostDetail
 *   POST   /posts/:id/comment    { text }                          -> CommentResponse (auth)
 *   POST   /posts/:id/vote                                          -> { upvotes }     (auth)
 *   PATCH  /posts/:id/status     { status }                        -> { id, status }   (admin)
 *
 * PostListItem  = { id, title, description, category, upvotes, createdAt, author }
 * PostDetail    = PostListItem + { status, comments: [CommentResponse] }
 * CommentResponse = { id, text, author, createdAt }
 * status values   = "active" | "pinned" | "archived" | "deleted"
 * category values = "technology" | "policy" | "operations" | "other"
 *
 * Usage:
 *   import { IdeaForgeAPI } from "./api.js";
 *   const api = new IdeaForgeAPI("http://localhost:8000");
 *   const { token, user } = await api.login("k.mwansa@smartzambia.gov.zm", "pw");
 *   const posts = await api.listPosts();
 * -----------------------------------------------------------------------
 */

export class IdeaForgeAPIError extends Error {
  constructor(message, status, body) {
    super(message);
    this.name = "IdeaForgeAPIError";
    this.status = status;
    this.body = body;
  }
}

export class IdeaForgeAPI {
  /**
   * @param {string} baseUrl - e.g. "http://localhost:8000" (no trailing slash)
   */
  constructor(baseUrl = "http://localhost:8000") {
    this.baseUrl = baseUrl.replace(/\/$/, "");
    // Token lives in memory only. Call setToken() yourself if you want to
    // persist it (e.g. to localStorage) across page reloads in your own app.
    this._token = null;
  }

  setToken(token) {
    this._token = token;
  }

  clearToken() {
    this._token = null;
  }

  get isAuthenticated() {
    return !!this._token;
  }

  // ---- internal request helper -----------------------------------------

  async _request(method, path, { body, auth = false } = {}) {
    const headers = { "Content-Type": "application/json" };
    if (auth) {
      if (!this._token) {
        throw new IdeaForgeAPIError("No auth token set — call login() or setToken() first.", 401, null);
      }
      headers["Authorization"] = `Bearer ${this._token}`;
    }

    let res;
    try {
      res = await fetch(`${this.baseUrl}${path}`, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });
    } catch (networkErr) {
      throw new IdeaForgeAPIError(
        `Network error reaching ${this.baseUrl}${path} — is the backend running and is CORS_ORIGINS set correctly? (${networkErr.message})`,
        0,
        null
      );
    }

    const isJson = res.headers.get("content-type")?.includes("application/json");
    const data = isJson ? await res.json().catch(() => null) : null;

    if (!res.ok) {
      const detail = data?.detail || res.statusText || "Request failed";
      throw new IdeaForgeAPIError(
        Array.isArray(detail) ? detail.map((d) => d.msg).join("; ") : detail,
        res.status,
        data
      );
    }

    return data;
  }

  // ---- auth ---------------------------------------------------------------

  /** Register a new @<ALLOWED_EMAIL_DOMAIN> user. Auto-stores the returned token. */
  async register(email, name, password) {
    const data = await this._request("POST", "/auth/register", {
      body: { email, name, password },
    });
    this.setToken(data.token);
    return data; // { token, user }
  }

  /** Log in. Auto-stores the returned token. */
  async login(email, password) {
    const data = await this._request("POST", "/auth/login", {
      body: { email, password },
    });
    this.setToken(data.token);
    return data; // { token, user }
  }

  logout() {
    this.clearToken();
  }

  // ---- posts ----------------------------------------------------------------

  /** GET /posts — active + pinned posts, pinned first, then newest. No auth required. */
  async listPosts() {
    return this._request("GET", "/posts");
  }

  /** GET /posts/:id — full post with comments. No auth required. */
  async getPost(postId) {
    return this._request("GET", `/posts/${postId}`);
  }

  /** POST /posts — create an idea. Requires login. category: technology|policy|operations|other */
  async createPost(title, description, category) {
    return this._request("POST", "/posts", {
      body: { title, description, category },
      auth: true,
    });
  }

  /** POST /posts/:id/comment — requires login. Returns the created comment. */
  async addComment(postId, text) {
    return this._request("POST", `/posts/${postId}/comment`, {
      body: { text },
      auth: true,
    });
  }

  /**
   * POST /posts/:id/vote — toggles the current user's upvote on the post
   * (adds it if not yet voted, removes it if already voted). Requires login.
   * Returns the post's new total: { upvotes }
   */
  async toggleVote(postId) {
    return this._request("POST", `/posts/${postId}/vote`, { auth: true });
  }

  // ---- admin ------------------------------------------------------------

  /**
   * PATCH /posts/:id/status — admin only.
   * status: "active" | "pinned" | "archived" | "deleted"
   */
  async updatePostStatus(postId, status) {
    return this._request("PATCH", `/posts/${postId}/status`, {
      body: { status },
      auth: true,
    });
  }
}
