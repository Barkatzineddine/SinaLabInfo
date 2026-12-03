// Page numbers to display: first, last, current ±1, with gaps marked as null.
function visiblePages(page, pageCount) {
  const pages = new Set([1, pageCount, page - 1, page, page + 1]);
  const sorted = [...pages].filter((n) => n >= 1 && n <= pageCount).sort((a, b) => a - b);
  const result = [];
  sorted.forEach((n, index) => {
    if (index > 0 && n - sorted[index - 1] > 1) result.push(null);
    result.push(n);
  });
  return result;
}

/** Accessible French pagination. Hidden when there is only one page. */
export default function Pagination({ page, pageCount, onChange, label = 'Pagination' }) {
  if (pageCount <= 1) return null;

  return (
    <nav className="pagination" aria-label={label}>
      <ul className="pagination__list">
        <li>
          <button
            type="button"
            className="pagination__button pagination__button--prev"
            disabled={page <= 1}
            onClick={() => onChange(page - 1)}
          >
            Précédent
          </button>
        </li>
        {visiblePages(page, pageCount).map((n, index) =>
          n === null ? (
            <li key={`ellipse-${index}`} className="pagination__ellipsis" aria-hidden="true">
              …
            </li>
          ) : (
            <li key={n}>
              <button
                type="button"
                className={n === page ? 'pagination__button pagination__button--current' : 'pagination__button'}
                aria-current={n === page ? 'page' : undefined}
                aria-label={`Page ${n}`}
                onClick={() => onChange(n)}
              >
                {n}
              </button>
            </li>
          ),
        )}
        <li>
          <button
            type="button"
            className="pagination__button pagination__button--next"
            disabled={page >= pageCount}
            onClick={() => onChange(page + 1)}
          >
            Suivant
          </button>
        </li>
      </ul>
    </nav>
  );
}
