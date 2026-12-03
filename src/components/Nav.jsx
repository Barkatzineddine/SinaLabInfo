import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { RESULTS_URL, SIGN_IN_URL } from '../config';
import { siteInfo } from '../content/siteInfo';
import logo from '../assets/logo.svg';
import Icon from './Icon';

// Main menu. Entries with `children` open a dropdown; `href` marks a back-office link.
const NAV_ITEMS = [
  { label: 'Accueil', to: '/', end: true },
  {
    id: 'patient',
    label: 'Patient',
    children: [
      { label: 'Espace patient', to: '/#espace-patient' },
      { label: 'Catalogue des analyses', to: '/catalogue' },
      { label: 'Questions fréquentes', to: '/faq' },
      { label: 'Mes résultats', href: RESULTS_URL },
    ],
  },
  { label: 'Réservation', to: '/reservation' },
  {
    id: 'professionnel',
    label: 'Professionnel',
    children: [
      { label: 'Espace professionnel', to: '/#espace-professionnel' },
      { label: 'Catalogue des analyses', to: '/catalogue' },
      { label: 'Accès professionnel', href: SIGN_IN_URL },
    ],
  },
  {
    id: 'annonces',
    label: 'Annonces',
    children: [
      { label: 'Bilans et forfaits', to: '/offres' },
      { label: "Offres d'emploi", to: '/recrutement' },
    ],
  },
  { label: 'Publications', to: '/publications' },
  { label: 'Nous connaître', to: '/connaitre' },
];

const navLinkClass = ({ isActive }) => (isActive ? 'main-nav__link main-nav__link--active' : 'main-nav__link');

// True when one of the dropdown's internal pages is the current page.
function isMenuActive(children, pathname) {
  return children.some((child) => child.to && !child.to.includes('#') && pathname.startsWith(child.to));
}

function SubmenuLink({ item }) {
  if (item.href) {
    return (
      <a className="main-nav__sublink" href={item.href}>
        {item.label}
      </a>
    );
  }
  // Hash links point to sections of the home page: no "active" state for them.
  if (item.to.includes('#')) {
    return (
      <Link className="main-nav__sublink" to={item.to}>
        {item.label}
      </Link>
    );
  }
  return (
    <NavLink
      to={item.to}
      className={({ isActive }) => (isActive ? 'main-nav__sublink main-nav__sublink--active' : 'main-nav__sublink')}
    >
      {item.label}
    </NavLink>
  );
}

export default function Nav() {
  const location = useLocation();
  const headerRef = useRef(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  // Adds a shadow under the sticky header once the page is scrolled.
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  // Close every menu when the route changes (adjusting state during render,
  // as recommended by React, instead of an effect).
  const [lastLocationKey, setLastLocationKey] = useState(location.key);
  if (location.key !== lastLocationKey) {
    setLastLocationKey(location.key);
    setMobileOpen(false);
    setOpenMenu(null);
  }

  // Close the open dropdown on Escape or on a click outside the header.
  useEffect(() => {
    if (!openMenu && !mobileOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key !== 'Escape') return;
      if (openMenu) {
        headerRef.current?.querySelector(`[aria-controls="menu-${openMenu}"]`)?.focus();
        setOpenMenu(null);
      } else {
        // The menu becomes hidden: give focus back to its toggle button.
        headerRef.current?.querySelector('.site-header__toggle')?.focus();
        setMobileOpen(false);
      }
    }
    function handlePointerDown(event) {
      if (!headerRef.current?.contains(event.target)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [openMenu, mobileOpen]);

  // Only one dropdown is marked as current, even when a page is in several menus (catalogue).
  const activeMenuId = NAV_ITEMS.find((item) => item.children && isMenuActive(item.children, location.pathname))?.id;

  return (
    <header className={scrolled || mobileOpen ? 'site-header site-header--scrolled' : 'site-header'} ref={headerRef}>
      <div className="site-header__inner">
        <Link to="/" className="site-header__brand" aria-label={`${siteInfo.name}, retour à l'accueil`}>
          <img className="site-header__logo" src={logo} alt="" width="32" height="44" />
          <span className="site-header__brand-text">
            <span className="site-header__name">{siteInfo.name}</span>
            <span className="site-header__tagline">Laboratoire d'analyses</span>
          </span>
        </Link>

        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={mobileOpen}
          aria-controls="navigation-principale"
          onClick={() => setMobileOpen((open) => !open)}
        >
          <Icon name={mobileOpen ? 'close' : 'menu'} size={26} />
          <span className="visually-hidden">{mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}</span>
        </button>

        <nav
          id="navigation-principale"
          className={mobileOpen ? 'main-nav main-nav--open' : 'main-nav'}
          aria-label="Navigation principale"
        >
          <ul className="main-nav__list">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <li key={item.id} className="main-nav__item main-nav__item--has-menu">
                  <button
                    type="button"
                    className={
                      activeMenuId === item.id
                        ? 'main-nav__menu-button main-nav__menu-button--active'
                        : 'main-nav__menu-button'
                    }
                    aria-expanded={openMenu === item.id}
                    aria-controls={`menu-${item.id}`}
                    onClick={() => setOpenMenu((current) => (current === item.id ? null : item.id))}
                  >
                    {item.label}
                    <Icon name="chevronDown" size={16} className="main-nav__chevron" />
                  </button>
                  <ul id={`menu-${item.id}`} className="main-nav__submenu" hidden={openMenu !== item.id}>
                    {item.children.map((child) => (
                      <li key={child.label} className="main-nav__subitem">
                        <SubmenuLink item={child} />
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.to} className="main-nav__item">
                  <NavLink to={item.to} end={item.end} className={navLinkClass}>
                    {item.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
          <a className="btn btn--primary btn--small main-nav__cta" href={SIGN_IN_URL}>
            <Icon name="user" size={18} />
            Espace patient
          </a>
        </nav>
      </div>
    </header>
  );
}
