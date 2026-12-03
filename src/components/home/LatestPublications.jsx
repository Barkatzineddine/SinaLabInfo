import { Link } from 'react-router-dom';
import usePublications from '../../hooks/usePublications';
import Icon from '../Icon';
import PublicationCard from '../PublicationCard';
import { PublicationSkeletons } from '../Skeletons';
import StateMessage from '../StateMessage';

const HOME_LIMIT = 3;

export default function LatestPublications() {
  const { status, items, retry } = usePublications(HOME_LIMIT);

  return (
    <section className="page-section latest-publications" aria-labelledby="latest-publications-title">
      <div className="container">
        <div className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">Actualités</p>
            <h2 id="latest-publications-title" className="section-title">
              Dernières publications
            </h2>
          </div>
          <Link to="/publications" className="btn btn--secondary">
            Toutes les publications
            <Icon name="arrowRight" size={18} />
          </Link>
        </div>

        {status === 'loading' && <PublicationSkeletons count={HOME_LIMIT} />}

        {status === 'error' && (
          <StateMessage
            tone="error"
            title="Les publications sont momentanément indisponibles."
            action={
              <button type="button" className="btn btn--secondary btn--small" onClick={retry}>
                <Icon name="refresh" size={18} />
                Réessayer
              </button>
            }
          >
            <p>Le service des actualités ne répond pas. Réessayez dans quelques instants.</p>
          </StateMessage>
        )}

        {status === 'ready' && items.length === 0 && (
          <StateMessage icon="fileText" title="Aucune publication pour le moment.">
            <p>Les actualités et conseils du laboratoire apparaîtront ici.</p>
          </StateMessage>
        )}

        {status === 'ready' && items.length > 0 && (
          <ul className="card-grid card-grid--3">
            {items.map((publication) => (
              <li key={publication._id}>
                <PublicationCard publication={publication} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
