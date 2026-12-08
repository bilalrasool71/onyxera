/* Login against the DelaPizza multi-site backend (POST /api/auth/login). */

export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "https://multisiteapi.runasp.net").replace(/\/$/, "");

/* Sent with the login so a normal user can only sign in on their own site
   (Admins can sign in anywhere). Must match SiteName in the backend's SiteDetails. */
export const AUTH_STORAGE_KEY = "onyxera_auth";

export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "onyxera";

const STORAGE_KEY = AUTH_STORAGE_KEY;

export type AuthUser = {
  userId: number;
  fullName: string;
  email: string;
  phoneNumber?: string | null;
  role: string;
  isActive: boolean;
  siteName?: string | null;
};

export type AuthData = {
  accessToken: string;
  accessTokenExpiresAt: string;
  refreshToken: string;
  refreshTokenExpiresAt: string;
  user: AuthUser;
  siteDetail?: { siteDetailId: number; siteName: string; logoUrl?: string | null } | null;
};

type ApiResponse<T> = { success: boolean; message?: string; data?: T; errors?: Record<string, string[]> };

export async function login(email: string, password: string): Promise<AuthData> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, siteName: SITE_NAME }),
    });
  } catch {
    throw new Error("Could not reach the server. Please try again later.");
  }

  const body = (await res.json().catch(() => null)) as ApiResponse<AuthData> | null;
  if (!res.ok || !body?.success || !body.data) {
    const validation = body?.errors ? Object.values(body.errors).flat()[0] : undefined;
    throw new Error(body?.message || validation || "Invalid email or password.");
  }

  /* The backend lets Admins sign in on every site; this page only accepts
     this site's own users. Revoke the tokens it just issued and reject. */
  if (!belongsToThisSite(body.data)) {
    await revoke(body.data.accessToken);
    throw new Error("Invalid email or password.");
  }

  saveAuth(body.data);
  return body.data;
}

function belongsToThisSite(auth: AuthData): boolean {
  const site = (auth.user.siteName ?? auth.siteDetail?.siteName ?? "").trim().toLowerCase();
  return site === SITE_NAME.trim().toLowerCase();
}

async function revoke(accessToken: string) {
  try {
    await fetch(`${API_URL}/api/auth/logout`, {
      method: "POST",
      headers: { Authorization: `Bearer ${accessToken}` },
    });
  } catch {
    /* Tokens expire on their own. */
  }
}

export async function logout(): Promise<void> {
  const auth = getAuth();
  clearAuth();
  if (auth) await revoke(auth.accessToken);
}

export function getAuth(): AuthData | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const auth = JSON.parse(raw) as AuthData;
    if (new Date(auth.refreshTokenExpiresAt).getTime() < Date.now() || !belongsToThisSite(auth)) {
      clearAuth();
      return null;
    }
    return auth;
  } catch {
    return null;
  }
}

export class NotSignedInError extends Error {
  constructor() {
    super("Your session has ended. Please log in again.");
  }
}

let refreshing: Promise<AuthData | null> | null = null;

/* Swaps the refresh token for a new access token. Shared, so parallel
   requests that all hit an expired token only refresh once. */
function refreshAuth(current: AuthData): Promise<AuthData | null> {
  refreshing ??= (async () => {
    try {
      const res = await fetch(`${API_URL}/api/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken: current.refreshToken }),
      });
      const body = (await res.json().catch(() => null)) as ApiResponse<AuthData> | null;
      if (!res.ok || !body?.success || !body.data || !belongsToThisSite(body.data)) {
        clearAuth();
        return null;
      }
      saveAuth(body.data);
      return body.data;
    } catch {
      return null;
    } finally {
      refreshing = null;
    }
  })();
  return refreshing;
}

/* fetch() to the backend as the signed-in user. Refreshes the access token
   when it has run out and retries once; throws NotSignedInError when the
   session cannot be renewed. */
export async function authFetch(path: string, init: RequestInit = {}): Promise<Response> {
  let auth = getAuth();
  if (!auth) throw new NotSignedInError();

  if (new Date(auth.accessTokenExpiresAt).getTime() - Date.now() < 30_000) {
    auth = await refreshAuth(auth);
    if (!auth) throw new NotSignedInError();
  }

  const send = (token: string) =>
    fetch(`${API_URL}${path}`, {
      ...init,
      headers: { ...(init.headers ?? {}), Authorization: `Bearer ${token}` },
    });

  let res = await send(auth.accessToken);
  if (res.status === 401) {
    const renewed = await refreshAuth(auth);
    if (!renewed) throw new NotSignedInError();
    res = await send(renewed.accessToken);
    if (res.status === 401) throw new NotSignedInError();
  }
  return res;
}

function saveAuth(auth: AuthData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
  } catch {
    /* Storage blocked (private mode) — the login still worked for this page. */
  }
}

function clearAuth() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
}
