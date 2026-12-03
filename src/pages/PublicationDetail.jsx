import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icon';
import PageMeta from '../components/PageMeta';
import PublicationCard from '../components/PublicationCard';
import PublicationImage from '../components/PublicationImage';
import { ArticleSkeleton } from '../components/Skeletons';
import StateMessage from '../components/StateMessage';
import usePublications from '../hooks/usePublications';
import '../styles/publications.css';
import { fetchPublication } from '../lib/api';
import { excerptOf, formatDate, paragraphsOf } from '../lib/publications';

const RELATED_COUNT = 3;

export default function PublicationDetail() {
  const { id } = useParams();
  // status: 'loading' | 'ready' | 'notFound' | 'error'
  const [state, setState] = useState({ id: null, status: 'loading', publication: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetchPublication(id, { signal: controller.signal })
      .then((publication) => setState({ id, status: 'ready', publication }))
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setState({ id, status: error.notFound ? 'notFound' : 'error', publication: null });
      });
    return () => controller.abort();
  }, [id, attempt]);

  // A state left over from the previous id means the new one is still loading.
  const status = state.id === id ? state.status : 'loading';
  const { publication } = state;

  return (
    <div className="publication">
      <div className="container page-section publication__container">
        <p className="publication__back">
          <Link className="text-link text-link--back" to="/publications">
            <Icon name="arrowLeft" size={18} />
            Toutes les publications
          </Link>
        </p>

        {status === 'loading' && (
          <>
            <PageMeta title="Publication" />
            <ArticleSkeleton />
          </>
        )}

        {status === 'notFound' && (
          <>
            <PageMeta title="Publication introuvable" />
            <h1 className="publication__title">Publication introuvable</h1>
            <StateMessage
              icon="search"
              title="Cette publication n'existe pas ou a été retirée."
              action={
                <Link className="btn btn--secondary btn--small" to="/publications">
                  Toutes les publications
                </Link>
              }
            />
          </>
        )}

        {status === 'error' && (
          <>
            <PageMeta title="Publication" />
            <h1 className="publication__title">Publication indisponible</h1>
            <StateMessage
              tone="error"
              title="Impossible de charger la publication."
              action={
                <button
                  type="button"
                  className="btn btn--secondary btn--small"
                  onClick={() => {
                    // Show the skeleton again so the retry is visible (and re-announced).
                    setState({ id, status: 'loading', publication: null });
                    setAttempt((n) => n + 1);
                  }}
                >
                  <Icon name="refresh" size={18} />
                  Réessayer
                </button>
              }
            >
              <p>Le service des actualités ne répond pas. Réessayez plus tard.</p>
            </StateMessage>
          </>
        )}

        {status === 'ready' && <PublicationArticle publication={publication} />}
      </div>

      {status === 'ready' && <RelatedPublications currentId={id} />}
    </div>
  );
}

function PublicationArticle({ publication }) {
  const date = formatDate(publication.createdAt);
  return (
    <article className="publication__article">
      <PageMeta title={publication.title} description={publication.description || excerptOf(publication, 160)} />
      <header className="publication__header">
        <h1 className="publication__title">{publication.title}</h1>
        {date && (
          <p className="publication__date">
            <Icon name="calendar" size={18} />
            <span>
              Publié le <time dateTime={publication.createdAt}>{date}</time>
            </span>
          </p>
        )}
        {publication.description && <p className="publication__lead">{publication.description}</p>}
      </header>
      {publication.img && <PublicationImage src={publication.img} className="publication__image" eager />}
      <div className="publication__content">
        {paragraphsOf(publication.content).map((paragraph, index) => (
          // Paragraph order is fixed, the index is a stable key here.
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}

// "À lire aussi": the newest publications other than the current one.
function RelatedPublications({ currentId }) {
  const { status, items } = usePublications(RELATED_COUNT + 1);
  const related = items.filter((p) => p._id !== currentId).slice(0, RELATED_COUNT);
  if (status !== 'ready' || related.length === 0) return null;

  return (
    <aside className="page-section page-section--tint related-publications" aria-labelledby="related-title">
      <div className="container">
        <h2 id="related-title" className="section-title">
          À lire aussi
        </h2>
        <ul className="card-grid card-grid--3">
          {related.map((publication) => (
            <li key={publication._id}>
              <PublicationCard publication={publication} />
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
