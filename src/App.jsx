import { lazy } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ErrorPage from './components/ErrorPage';
import Layout from './components/Layout';
import { LegacyPublicationRedirect, RedirectKeepingQuery } from './components/Redirects';
// The home page is the usual landing page: bundled with the entry to avoid a second
// round trip. Every other page is code-split and loaded on demand (Suspense in Layout).
import Home from './pages/Home';

const Candidature = lazy(() => import('./pages/Candidature'));
const Catalogue = lazy(() => import('./pages/Catalogue'));
const Confidentialite = lazy(() => import('./pages/Confidentialite'));
const Connaitre = lazy(() => import('./pages/Connaitre'));
const Faq = lazy(() => import('./pages/Faq'));
const MentionsLegales = lazy(() => import('./pages/MentionsLegales'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Offres = lazy(() => import('./pages/Offres'));
const PublicationDetail = lazy(() => import('./pages/PublicationDetail'));
const Publications = lazy(() => import('./pages/Publications'));
const Recrutement = lazy(() => import('./pages/Recrutement'));
const Reservation = lazy(() => import('./pages/Reservation'));

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    // Last resort, if the layout itself fails: a page without header and footer.
    errorElement: (
      <main className="site-main">
        <ErrorPage />
      </main>
    ),
    children: [
      {
        // Errors thrown by a page (or a page chunk that cannot be downloaded after a
        // redeploy) are shown inside the layout (header and footer kept).
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <Home /> },
          { path: 'catalogue', element: <Catalogue /> },
          { path: 'reservation', element: <Reservation /> },
          { path: 'faq', element: <Faq /> },
          { path: 'publications', element: <Publications /> },
          { path: 'publications/:id', element: <PublicationDetail /> },
          { path: 'recrutement', element: <Recrutement /> },
          { path: 'recrutement/candidature', element: <Candidature /> },
          // Case-sensitive so that the old "/Offres" URL is redirected rather than served as is.
          { path: 'offres', element: <Offres />, caseSensitive: true },
          { path: 'connaitre', element: <Connaitre /> },
          { path: 'confidentialite', element: <Confidentialite /> },
          { path: 'mentions-legales', element: <MentionsLegales /> },

          // Old URLs (shared links, back-office redirects): keep the query string.
          { path: 'resarvation', element: <RedirectKeepingQuery to="/reservation" /> },
          { path: 'publication', element: <LegacyPublicationRedirect /> },
          { path: 'RecrutementForm', element: <RedirectKeepingQuery to="/recrutement/candidature" /> },
          { path: 'Offres', element: <RedirectKeepingQuery to="/offres" />, caseSensitive: true },

          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
