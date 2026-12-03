import { API_URL } from '../config';
import { ERROR_MESSAGES } from './messages';

// Error codes inferred from the HTTP status when the response body is not JSON.
const STATUS_CODES = { 400: 'validation', 413: 'taille', 429: 'quota' };

/**
 * Sends one of the public forms (reservation, feedback, application) to the back office.
 * Follows the shared JSON contract: `Accept: application/json`, no cookies.
 * Never throws: always resolves to { ok, message, error?, fields? }.
 *
 * @param {string} path e.g. '/reservation'
 * @param {URLSearchParams|FormData} body
 * @param {string} successFallback message shown if the server sends none
 */
export async function submitPublicForm(path, body, successFallback) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      credentials: 'omit',
      body,
    });
  } catch {
    // Network failure, CORS refusal or an unexpected cross-origin redirect.
    return { ok: false, error: 'reseau', message: ERROR_MESSAGES.reseau, fields: {} };
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    // Body is not JSON (proxy error page, old back-office version…): rely on the status.
  }

  if (response.ok && data?.ok) {
    return { ok: true, message: data.message || successFallback };
  }

  const error = data?.error || STATUS_CODES[response.status] || 'serveur';
  return {
    ok: false,
    error,
    message: data?.message || ERROR_MESSAGES[error] || ERROR_MESSAGES.serveur,
    fields: data?.fields || {},
  };
}

// Error thrown by the publication helpers; `notFound` distinguishes a 404.
export class ApiError extends Error {
  constructor(status) {
    super(`API error ${status}`);
    this.status = status;
    this.notFound = status === 404;
  }
}

async function getJson(path, signal) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { Accept: 'application/json' },
    credentials: 'omit',
    signal,
  });
  if (!response.ok) throw new ApiError(response.status);
  return response.json();
}

// Newest publications first (the API caps `limit` at 50).
export async function fetchPublications({ limit = 50, signal } = {}) {
  const data = await getJson(`/api-pub?limit=${encodeURIComponent(limit)}`, signal);
  return Array.isArray(data) ? data : [];
}

export function fetchPublication(id, { signal } = {}) {
  return getJson(`/api-pub/${encodeURIComponent(id)}`, signal);
}
