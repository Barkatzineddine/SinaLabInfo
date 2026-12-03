// Loading placeholders. The shapes are decorative (aria-hidden); a visually hidden
// role="status" text tells screen-reader users what is loading.

export function PublicationSkeletons({ count = 3, label = 'Chargement des publications…' }) {
  return (
    <div className="skeleton-group">
      <p role="status" className="visually-hidden">
        {label}
      </p>
      <ul className="card-grid card-grid--3" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <li key={index} className="skeleton-card">
            <div className="skeleton skeleton--image" />
            <div className="skeleton-card__body">
              <div className="skeleton skeleton--line skeleton--short" />
              <div className="skeleton skeleton--title" />
              <div className="skeleton skeleton--line" />
              <div className="skeleton skeleton--line" />
              <div className="skeleton skeleton--line skeleton--medium" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ArticleSkeleton() {
  return (
    <div className="article-skeleton">
      <p role="status" className="visually-hidden">
        Chargement de la publication…
      </p>
      <div aria-hidden="true">
        <div className="skeleton skeleton--line skeleton--short" />
        <div className="skeleton skeleton--heading" />
        <div className="skeleton skeleton--heading skeleton--medium" />
        <div className="skeleton skeleton--banner" />
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className={`skeleton skeleton--line${index === 5 ? ' skeleton--medium' : ''}`} />
        ))}
      </div>
    </div>
  );
}

// Suspense fallback while a page's code is being downloaded.
export function PageSkeleton() {
  return (
    <div className="page-skeleton">
      <p role="status" className="visually-hidden">
        Chargement de la page…
      </p>
      <div className="page-skeleton__header" aria-hidden="true">
        <div className="container">
          <div className="skeleton skeleton--on-dark skeleton--heading skeleton--medium" />
          <div className="skeleton skeleton--on-dark skeleton--line" />
          <div className="skeleton skeleton--on-dark skeleton--line skeleton--medium" />
        </div>
      </div>
      <div className="container page-skeleton__body" aria-hidden="true">
        <div className="skeleton skeleton--block" />
        <div className="skeleton skeleton--block" />
        <div className="skeleton skeleton--block" />
      </div>
    </div>
  );
}
