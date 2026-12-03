import { Link } from 'react-router-dom';
import Accordion from '../components/Accordion';
import PageHeader from '../components/PageHeader';
import PageMeta from '../components/PageMeta';
import { faq } from '../content/faq';
import Icon from '../components/Icon';
import '../styles/faq.css';

export default function Faq() {
  return (
    <div className="faq">
      <PageMeta
        title="Questions fréquentes"
        description="Jeûne, ordonnance, recueil des urines, délais des résultats, prélèvements à domicile : les réponses aux questions les plus fréquentes."
      />
      <PageHeader
        eyebrow="Aide"
        title="Questions fréquentes"
        intro="Les réponses aux questions que l'on nous pose le plus souvent avant et après un prélèvement."
      />

      <div className="container page-section faq__layout">
        <nav className="faq__nav" aria-label="Thèmes de la FAQ">
          <p className="faq__nav-title">Thèmes</p>
          <ul>
            {faq.map((group) => (
              <li key={group.id}>
                <a href={`#faq-${group.id}`}>{group.theme}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="faq__groups">
          {faq.map((group) => (
            <section key={group.id} className="faq__group" aria-labelledby={`faq-${group.id}`}>
              <h2 id={`faq-${group.id}`} className="faq__group-title">
                {group.theme}
              </h2>
              <Accordion
                idPrefix={`faq-${group.id}`}
                items={group.questions.map((q) => ({
                  id: q.id,
                  title: q.question,
                  content: <p>{q.reponse}</p>,
                }))}
              />
            </section>
          ))}

          <div className="card card--tint faq__more">
            <span className="icon-badge">
              <Icon name="mail" />
            </span>
            <p>
              Vous ne trouvez pas votre réponse ? Consultez le <Link to="/catalogue">catalogue des analyses</Link> ou{' '}
              <a href="#contact">écrivez-nous</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
