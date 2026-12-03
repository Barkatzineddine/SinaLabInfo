// Small inline icon set (24×24 stroke icons drawn for this site, inherit currentColor).
// Icons are decorative by default (aria-hidden); pass `label` when one carries meaning alone.

const PATHS = {
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowLeft: <path d="M19 12H5M11 18l-6-6 6-6" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.3 2.4 2.4 4.6-4.9" />
    </>
  ),
  flask: (
    <>
      <path d="M9 3h6M10 3v6.2L4.6 18.4A1.7 1.7 0 0 0 6.1 21h11.8a1.7 1.7 0 0 0 1.5-2.6L14 9.2V3" />
      <path d="M7.2 15h9.6" />
    </>
  ),
  microscope: (
    <>
      <path d="M6 21h12M9 21v-3M8 18h8" />
      <path d="M14.5 15.5a5 5 0 0 0 1.8-9.1" />
      <path d="m8.6 4.3 3-1.7 3.9 6.8-3 1.7z" />
      <path d="M10.6 11.7 9.4 9.6" />
    </>
  ),
  droplet: <path d="M12 3.2s-6 6.6-6 11a6 6 0 0 0 12 0c0-4.4-6-11-6-11Z" />,
  shield: (
    <>
      <path d="M12 3 5 5.8v5.4c0 4.4 3 8.3 7 9.8 4-1.5 7-5.4 7-9.8V5.8L12 3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4.5" width="14" height="16.5" rx="2.5" />
      <path d="M9 3.5h6v3H9zM8.5 11h7M8.5 15h5" />
    </>
  ),
  fileText: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
  home: (
    <>
      <path d="m3.5 11 8.5-7 8.5 7" />
      <path d="M5.5 9.5V20h13V9.5M10 20v-5.5h4V20" />
    </>
  ),
  building: (
    <>
      <path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M2.5 21h19" />
      <path d="M10 6.5v4M8 8.5h4M8.5 14.5h3M8.5 17.5h3" />
    </>
  ),
  mapPin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  phone: (
    <path d="M6.6 3.5h2.6l1.4 4-2 1.3a11 11 0 0 0 6.6 6.6l1.3-2 4 1.4V17a2.5 2.5 0 0 1-2.7 2.5A16 16 0 0 1 4.1 6.2 2.5 2.5 0 0 1 6.6 3.5Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  stethoscope: (
    <>
      <path d="M5 3.5H4v5a5 5 0 0 0 10 0v-5h-1" />
      <path d="M9 13.5v1a5.5 5.5 0 0 0 11 0V12" />
      <circle cx="20" cy="10" r="2" />
    </>
  ),
  heartPulse: (
    <>
      <path d="M19.5 12.6 12 20l-7.5-7.4a4.8 4.8 0 0 1 7.5-6 4.8 4.8 0 0 1 7.5 6Z" />
      <path d="M3.5 12h4l1.5-2.5 2.5 5 1.5-2.5h7.5" />
    </>
  ),
  bacteria: (
    <>
      <rect x="6" y="7" width="12" height="10" rx="5" />
      <path d="M9 10.5h.01M14 13.5h.01M12 11h.01M6 9 3.5 7.5M6 15l-2.5 1.5M18 9l2.5-1.5M18 15l2.5 1.5" />
    </>
  ),
  dna: (
    <path d="M7 3c0 6 10 6 10 12 0 3-1.5 4.6-2.5 6M17 3c0 6-10 6-10 12 0 3 1.5 4.6 2.5 6M8.2 6.5h7.6M8.2 17.5h7.6M9.5 9.8h5M9.5 14.2h5" />
  ),
  syringe: (
    <path d="m18 2.5 3.5 3.5M16.5 4l3.5 3.5M19 6l-9.5 9.5-3-3L16 3M11.5 8.5l1.5 1.5M9 11l1.5 1.5M6.5 15.5 3 21" />
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.2-4.2" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5M12 7.6h.01" />
    </>
  ),
  alert: (
    <>
      <path d="M10.3 4.3 2.8 17.5A2 2 0 0 0 4.5 20.5h15a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9.5v4.5M12 17.2h.01" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 11a8 8 0 0 0-14.6-4.5M4 13a8 8 0 0 0 14.6 4.5" />
      <path d="M5 3.5v3.5h3.5M19 20.5V17h-3.5" />
    </>
  ),
  quote: (
    <path d="M9.5 7.5C6.5 8.3 4.5 10.6 4.5 14v3.5h5V13H7.2c.2-1.7 1.2-2.8 2.8-3.4ZM19.5 7.5c-3 .8-5 3.1-5 6.5v3.5h5V13h-2.3c.2-1.7 1.2-2.8 2.8-3.4Z" />
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18" />
    </>
  ),
  sparkles: (
    <path d="M12 3.5 13.6 8 18 9.5l-4.4 1.6L12 15.5l-1.6-4.4L6 9.5 10.4 8ZM18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z" />
  ),
  lock: (
    <>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </>
  ),
  externalLink: (
    <path d="M14 4h6v6M20 4l-9 9M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" />
  ),
  upload: <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M4 15.5v3A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5v-3" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

export default function Icon({ name, size = 24, className = 'icon', label }) {
  const path = PATHS[name];
  if (!path) return null;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      aria-hidden={label ? undefined : true}
      role={label ? 'img' : undefined}
      aria-label={label}
    >
      {path}
    </svg>
  );
}
