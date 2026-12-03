// Title band at the top of every inner page (the page's only <h1>).
// `eyebrow` is a short label above the title; `children` go under the intro (actions…).
export default function PageHeader({ title, intro, eyebrow, children }) {
  return (
    <header className="page-header">
      <div className="container page-header__inner">
        {eyebrow && <p className="page-header__eyebrow">{eyebrow}</p>}
        <h1 className="page-header__title">{title}</h1>
        {intro && <p className="page-header__intro">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
