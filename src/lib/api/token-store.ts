/**
 * Access tokens live in memory only (never localStorage) since the refresh
 * token is an httpOnly cookie the browser handles automatically. On page
 * load the store is empty until AuthProvider calls /auth/refresh to obtain
 * a fresh access token from that cookie.
 */
let accessToken: string | null = null;

export const tokenStore = {
  get: () => accessToken,
  set: (token: string | null) => {
    accessToken = token;
  }
};
