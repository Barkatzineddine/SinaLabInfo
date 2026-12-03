import { Navigate, useLocation } from 'react-router-dom';

// Redirects an old URL to its new path, keeping the query string and the hash
// (the back office may still redirect visitors to the old URLs with ?error=…).
export function RedirectKeepingQuery({ to }) {
  const { search, hash } = useLocation();
  return <Navigate to={`${to}${search}${hash}`} replace />;
}

// /publication?id=X  ->  /publications/X (other query parameters are kept).
export function LegacyPublicationRedirect() {
  const { search, hash } = useLocation();
  const params = new URLSearchParams(search);
  const id = params.get('id');
  params.delete('id');
  const rest = params.toString();
  const path = id ? `/publications/${encodeURIComponent(id)}` : '/publications';
  return <Navigate to={`${path}${rest ? `?${rest}` : ''}${hash}`} replace />;
}
