import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import PageMeta from '../components/PageMeta';
import Pagination from '../components/Pagination';
import { analyses } from '../content/analyses';
import { getSpecialite, specialites } from '../content/specialites';
import Icon from '../components/Icon';
import StateMessage from '../components/StateMessage';
import '../styles/catalogue.css';

const PER_PAGE = 10;

// Lower case without accents, for accent-insensitive search ("hemogramme" finds "Hémogramme").
const normalise = (text) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const firstLetter = (text) => normalise(text).charAt(0).toUpperCase();

// Everything below is computed once from the full data set.
const SORTED = [...analyses].sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
const LETTERS = [...new Set(SORTED.map((a) => firstLetter(a.nom)))].sort();
const SEARCH_TEXT = new Map(
  SORTED.map((a) => [
    a.code,
    normalise([a.code, a.nom, getSpecialite(a.specialite)?.nom, ...(a.motsCles ?? [])].join(' ')),
  ]),
);

const plural = (count, word) => `${count} ${word}${count > 1 ? 's' : ''}`;

export default function Catalogue() {
  const [params, setParams] = useSearchParams();
  const listRef = useRef(null);

  // Filters live in the URL (?q=…&specialite=…&lettre=…&page=…): shareable, and the
  // home page links to /catalogue?specialite=…. Unknown values are ignored.
  const q = params.get('q') ?? '';
  const specialite = getSpecialite(params.get('specialite')) ? params.get('specialite') : '';
  const lettre = LETTERS.includes(params.get('lettre')) ? params.get('lettre') : '';
  const hasFilters = Boolean(q || specialite || lettre);

  // The search box keeps its own text: the URL is updated inside a router transition,
  // which must not drive a text input (characters would flicker and the cursor jump).
  // It follows ?q= again only when the URL changes from elsewhere (Back, reset, link).
  const [text, setText] = useState(q);
  const lastPushed = useRef(q);
  useEffect(() => {
    if (q !== lastPushed.current) {
      lastPushed.current = q;
      setText(q);
    }
  }, [q]);

  function onSearchChange(value) {
    setText(value);
    lastPushed.current = value;
    updateFilters({ q: value });
  }

  const filtered = useMemo(() => {
    const terms = normalise(q).split(/\s+/).filter(Boolean);
    return SORTED.filter(
      (a) =>
        (!specialite || a.specialite === specialite) &&
        (!lettre || firstLetter(a.nom) === lettre) &&
        terms.every((term) => SEARCH_TEXT.get(a.code).includes(term)),
    );
  }, [q, specialite, lettre]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const page = Math.min(Math.max(Number.parseInt(params.get('page'), 10) || 1, 1), pageCount);
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  // Updates some filters and goes back to page 1.
  function updateFilters(changes) {
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        for (const [key, value] of Object.entries(changes)) {
          if (value) next.set(key, value);
          else next.delete(key);
        }
        next.delete('page');
        return next;
      },
      { replace: true },
    );
  }

  function resetFilters() {
    setParams({}, { replace: true });
  }

  function goToPage(n) {
    setParams((current) => {
      const next = new URLSearchParams(current);
      if (n > 1) next.set('page', String(n));
      else next.delete('page');
      return next;
    });
    listRef.current?.scrollIntoView({ block: 'start' });
  }

  return (
    <div className="catalogue">
      <PageMeta
        title="Catalogue des analyses"
        description="Catalogue des analyses de SinaLab : type de prélèvement, jeûne, délai de rendu et consignes de préparation pour chaque examen."
      />
      <PageHeader
        eyebrow="Espace patient"
        title="Catalogue des analyses"
        intro="Pour chaque analyse : le type de prélèvement, la nécessité d'être à jeun, le délai de rendu des résultats et les consignes de préparation."
      />

      <div className="container page-section catalogue__layout">
        <form className="card catalogue__filters" role="search" onSubmit={(event) => event.preventDefault()}>
          <h2 className="catalogue__filters-title">Filtrer les analyses</h2>
          <div className="form-field">
            <label className="form-field__label" htmlFor="catalogue-recherche">
              Rechercher une analyse
            </label>
            <div className="input-icon">
              <Icon name="search" size={20} />
              <input
                id="catalogue-recherche"
                className="form-field__control"
                type="search"
                placeholder="Ex. : glycémie, TSH, ECBU"
                value={text}
                onChange={(event) => onSearchChange(event.target.value)}
              />
            </div>
          </div>

          <div className="form-field">
            <label className="form-field__label" htmlFor="catalogue-specialite">
              Spécialité
            </label>
            <select
              id="catalogue-specialite"
              className="form-field__control"
              value={specialite}
              onChange={(event) => updateFilters({ specialite: event.target.value })}
            >
              <option value="">Toutes les spécialités</option>
              {specialites.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nom}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="letter-filter">
            <legend className="form-field__label">Première lettre</legend>
            <div className="letter-filter__list">
              <button
                type="button"
                className="letter-filter__button letter-filter__button--all"
                aria-pressed={!lettre}
                onClick={() => updateFilters({ lettre: '' })}
              >
                Toutes
              </button>
              {LETTERS.map((letter) => (
                <button
                  key={letter}
                  type="button"
                  className="letter-filter__button"
                  aria-pressed={lettre === letter}
                  onClick={() => updateFilters({ lettre: lettre === letter ? '' : letter })}
                >
                  {letter}
                </button>
              ))}
            </div>
          </fieldset>

          <button
            type="button"
            className="btn btn--ghost btn--small btn--block"
            onClick={resetFilters}
            disabled={!hasFilters}
          >
            <Icon name="refresh" size={18} />
            Réinitialiser les filtres
          </button>
        </form>

        <section className="catalogue__results" aria-labelledby="catalogue-resultats" ref={listRef}>
          <h2 id="catalogue-resultats" className="visually-hidden">
            Liste des analyses
          </h2>
          <p className="catalogue__count" role="status">
            {hasFilters
              ? `${plural(filtered.length, 'analyse')} sur ${analyses.length}`
              : `${plural(analyses.length, 'analyse')} au catalogue`}
          </p>

          {filtered.length === 0 ? (
            <StateMessage
              icon="search"
              title="Aucune analyse ne correspond à votre recherche."
              action={
                <button type="button" className="btn btn--secondary btn--small" onClick={resetFilters}>
                  Réinitialiser les filtres
                </button>
              }
            >
              <p>Vérifiez l'orthographe ou essayez le code de l'analyse (par exemple FNS, TSH, ECBU).</p>
            </StateMessage>
          ) : (
            <ul className="analysis-list">
              {visible.map((analyse) => (
                <AnalysisItem key={analyse.code} analyse={analyse} />
              ))}
            </ul>
          )}

          <Pagination page={page} pageCount={pageCount} onChange={goToPage} label="Pages du catalogue" />
        </section>
      </div>
    </div>
  );
}

// One analysis: summary line, with a disclosure button revealing the details.
function AnalysisItem({ analyse }) {
  const [open, setOpen] = useState(false);
  const detailsId = `analyse-${analyse.code}`;
  const specialiteNom = getSpecialite(analyse.specialite)?.nom;

  return (
    <li className={open ? 'analysis analysis--open' : 'analysis'}>
      <h3 className="analysis__heading">
        <button
          type="button"
          className="analysis__toggle"
          aria-expanded={open}
          aria-controls={detailsId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="analysis__main">
            <span className="analysis__name">{analyse.nom}</span>
            <span className="analysis__meta">
              <span className="badge badge--code">{analyse.code}</span>
              <span className="badge badge--tint">{specialiteNom}</span>
              <span className="analysis__delai">
                <Icon name="clock" size={16} />
                <span className="visually-hidden">Délai : </span>
                {analyse.delai}
              </span>
              {analyse.aJeun && <span className="badge badge--jeun">À jeun</span>}
            </span>
          </span>
          <span className="analysis__chevron" aria-hidden="true">
            <Icon name="chevronDown" size={20} />
          </span>
        </button>
      </h3>
      <div id={detailsId} className="analysis__details" hidden={!open}>
        <dl className="analysis__facts">
          <div className="analysis__fact">
            <dt>Code</dt>
            <dd>{analyse.code}</dd>
          </div>
          <div className="analysis__fact">
            <dt>Spécialité</dt>
            <dd>{specialiteNom}</dd>
          </div>
          <div className="analysis__fact">
            <dt>Prélèvement</dt>
            <dd>{analyse.prelevement}</dd>
          </div>
          <div className="analysis__fact">
            <dt>À jeun</dt>
            <dd>{analyse.aJeun ? 'Oui' : 'Non'}</dd>
          </div>
          <div className="analysis__fact">
            <dt>Délai de rendu</dt>
            <dd>{analyse.delai}</dd>
          </div>
          <div className="analysis__fact analysis__fact--wide">
            <dt>Consignes</dt>
            <dd>{analyse.consignes}</dd>
          </div>
        </dl>
        <Link className="btn btn--primary btn--small" to={`/reservation?analyse=${analyse.code}`}>
          <Icon name="calendar" size={18} />
          Prendre rendez-vous pour cette analyse
        </Link>
      </div>
    </li>
  );
}
