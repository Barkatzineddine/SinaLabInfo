import { getConseilDuJour } from '../../content/conseils';
import Icon from '../Icon';

export default function ConseilDuJour() {
  return (
    <section className="conseil" aria-labelledby="conseil-title">
      <div className="container conseil__inner">
        <span className="conseil__icon">
          <Icon name="quote" size={36} />
        </span>
        <div>
          <h2 id="conseil-title" className="conseil__title">
            Conseil du jour
          </h2>
          <p className="conseil__text">{getConseilDuJour()}</p>
        </div>
      </div>
    </section>
  );
}
