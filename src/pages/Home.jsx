import PageMeta from '../components/PageMeta';
import ConseilDuJour from '../components/home/ConseilDuJour';
import ContactSection from '../components/home/ContactSection';
import Espaces from '../components/home/Espaces';
import Hero from '../components/home/Hero';
import LatestPublications from '../components/home/LatestPublications';
import QuickAccess from '../components/home/QuickAccess';
import ReservationCards from '../components/home/ReservationCards';
import Specialites from '../components/home/Specialites';
import { siteInfo } from '../content/siteInfo';
import '../styles/home.css';

export default function Home() {
  return (
    <div className="home">
      <PageMeta description={siteInfo.description} />
      <Hero />
      <QuickAccess />
      <Espaces />
      <ReservationCards />
      <Specialites />
      <LatestPublications />
      <ConseilDuJour />
      <ContactSection />
    </div>
  );
}
