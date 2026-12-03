// Address of the SinaLab back office (Express), from VITE_API_URL.
// vite.config.js refuses to build for production without it, so the localhost
// fallback can only ever be used by the dev server.
const rawApiUrl = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:8000' : '');

export const API_URL = rawApiUrl.replace(/\/+$/, '');

// Back-office pages linked from the public site.
export const SIGN_IN_URL = `${API_URL}/sign-in`;
// Redirects to the sign-in page when the visitor is not logged in.
export const RESULTS_URL = `${API_URL}/results`;

// Must match MAX_UPLOAD_BYTES on the back office (10 MB per file).
export const MAX_UPLOAD_MB = 10;
export const MAX_UPLOAD_BYTES = MAX_UPLOAD_MB * 1024 * 1024;
