import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import PageMeta from '../components/PageMeta';
import PublicationCard from '../components/PublicationCard';
import { PublicationSkeletons } from '../components/Skeletons';
import StateMessage from '../components/StateMessage';
import usePublications from '../hooks/usePublications';
import '../styles/publications.css';

export default function Publications() {
  const { status, items, retry } = usePublications(50);
  const [featured, ...others] = items;

  return (
    <div className="publications">
      <PageMeta
        title="Publications"
        description="Actualités, informations de santé et annonces du laboratoire SinaLab."
      />
      <PageHeader
        eyebrow="Actualités"
        title="Publications"
        intro="Actualités du laboratoire, conseils de santé et informations pratiques."
      />

      <div className="container page-section">
        {status === 'loading' && <PublicationSkeletons count={6} />}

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

        {status === 'ready' && featured && (
          <>
            <section className="publications__featured" aria-labelledby="publications-recente">
              <h2 id="publications-recente" className="section-title section-title--small">
                À la une
              </h2>
              <PublicationCard publication={featured} featured />
            </section>

            {others.length > 0 && (
              <section className="publications__all" aria-labelledby="publications-precedentes">
                <h2 id="publications-precedentes" className="section-title section-title--small">
                  Publications précédentes
                </h2>
                <ul className="card-grid card-grid--3">
                  {others.map((publication) => (
                    <li key={publication._id}>
                      <PublicationCard publication={publication} />
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}
