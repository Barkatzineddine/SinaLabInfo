import { useEffect } from 'react';
import { Link, useRouteError } from 'react-router-dom';
import Icon from './Icon';
import PageMeta from './PageMeta';

/**
 * Route error boundary (errorElement): shown when a page throws while rendering,
 * or when a lazily loaded chunk cannot be fetched after a redeploy.
 */
export default function ErrorPage() {
  const error = useRouteError();

  useEffect(() => {
    if (import.meta.env.DEV) console.error(error);
  }, [error]);

  return (
    <section className="page-section not-found error-page" aria-labelledby="error-title">
      <PageMeta title="Erreur" />
      <div className="container not-found__inner">
        <span className="icon-badge icon-badge--large error-page__icon">
          <Icon name="alert" size={30} />
        </span>
        <h1 id="error-title" className="error-page__title">
          Une erreur est survenue
        </h1>
        <p className="error-page__text">
          Cette page n'a pas pu s'afficher. Rechargez-la ; si le problème persiste, revenez un peu plus tard.
        </p>
        <div className="error-page__actions">
          <button type="button" className="btn btn--primary" onClick={() => window.location.reload()}>
            Recharger la page
          </button>
          <Link className="btn btn--secondary" to="/">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </section>
  );
}
