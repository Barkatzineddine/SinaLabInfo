import { Link } from 'react-router-dom';
import { excerptOf, formatDate } from '../lib/publications';
import Icon from './Icon';
import PublicationImage from './PublicationImage';

// Publication teaser used on the home page, the list page and "À lire aussi".
// The title link is stretched over the whole card (CSS), so the card is one tab stop.
export default function PublicationCard({ publication, headingLevel = 3, showImage = true, featured = false }) {
  const Heading = `h${headingLevel}`;
  const date = formatDate(publication.createdAt);
  const url = `/publications/${publication._id}`;

  return (
    <article className={featured ? 'publication-card publication-card--featured' : 'publication-card'}>
      {showImage && (
        <div className="publication-card__media">
          <PublicationImage src={publication.img} className="publication-card__image" eager={featured} />
        </div>
      )}
      <div className="publication-card__body">
        {date && (
          <p className="publication-card__date">
            <Icon name="calendar" size={16} />
            <time dateTime={publication.createdAt}>{date}</time>
          </p>
        )}
        <Heading className="publication-card__title">
          <Link to={url} className="publication-card__link">
            {publication.title}
          </Link>
        </Heading>
        <p className="publication-card__excerpt">{excerptOf(publication)}</p>
        <p className="publication-card__more" aria-hidden="true">
          Lire la suite
          <Icon name="arrowRight" size={18} />
        </p>
      </div>
    </article>
  );
}
