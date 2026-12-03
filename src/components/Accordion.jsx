import { useState } from 'react';

/**
 * Accessible accordion: each header is a <button aria-expanded> inside a heading,
 * each panel a labelled region. Open/closed state is local to each item.
 *
 * @param {{ id: string, title: string, content: React.ReactNode }[]} items
 * @param {string} idPrefix  makes the generated ids unique on the page
 * @param {2|3|4} headingLevel
 */
export default function Accordion({ items, idPrefix, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  return (
    <div className="accordion">
      {items.map((item) => (
        <AccordionItem key={item.id} id={`${idPrefix}-${item.id}`} title={item.title} Heading={Heading}>
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
}

function AccordionItem({ id, title, Heading, children }) {
  const [open, setOpen] = useState(false);
  const buttonId = `${id}-bouton`;
  const panelId = `${id}-panneau`;

  return (
    <div className={open ? 'accordion__item accordion__item--open' : 'accordion__item'}>
      <Heading className="accordion__heading">
        <button
          type="button"
          id={buttonId}
          className="accordion__button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="accordion__title">{title}</span>
          <span className="accordion__icon" aria-hidden="true" />
        </button>
      </Heading>
      <div id={panelId} role="region" aria-labelledby={buttonId} className="accordion__panel" hidden={!open}>
        {children}
      </div>
    </div>
  );
}
