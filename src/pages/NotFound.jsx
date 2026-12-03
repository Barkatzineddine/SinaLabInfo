import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';

export default function NotFound() {
  return (
    <section className="page-section not-found" aria-labelledby="not-found-title">
      <PageMeta title="Page introuvable" />
      <meta name="robots" content="noindex" />
      <div className="container not-found__inner">
        <p className="not-found__code" aria-hidden="true">
          404
        </p>
        <h1 id="not-found-title" className="not-found__title">
          Page introuvable
        </h1>
        <p className="not-found__text">
          La page que vous cherchez a été déplacée ou n'existe plus. Vérifiez l'adresse ou utilisez l'un des liens
          ci-dessous.
        </p>
        <ul className="not-found__links">
          <li>
            <Link className="btn btn--primary" to="/">
              Retour à l'accueil
            </Link>
          </li>
          <li>
            <Link className="btn btn--secondary" to="/catalogue">
              Catalogue des analyses
            </Link>
          </li>
          <li>
            <Link className="btn btn--secondary" to="/reservation">
              Prendre rendez-vous
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
