import { FiArrowUpRight, FiLinkedin, FiMail } from 'react-icons/fi';
import { contact } from '../data/contact';
import useT from '../i18n/useT';
import portrait from '../assets/c998cb71-0393-4104-87c4-b1377df5fcc2.jpg';

export default function Hero() {
  const { t } = useT();
  const [before, accent, after] = t.hero.line2;
  return (
    <section id="inicio" className="intro wrap" aria-labelledby="intro-title">
      <div className="intro-main">
        <h1 id="intro-title">
          <span className="intro-line"><span>{t.hero.line1}</span></span>{' '}
          <span className="intro-line"><span>{before}<em>{accent}</em>{after}</span></span>
        </h1>
        <p className="intro-lede">{t.hero.lede}</p>
      </div>

      <aside className="intro-card" aria-label={t.hero.card}>
        <div className="intro-card-who">
          <img src={portrait} alt="Maximiliano Prieto" className="intro-portrait" width="96" height="120" />
          <div>
            <p className="intro-name">Maximiliano Prieto</p>
            <p>{t.hero.role}</p>
            <p>{t.hero.city}</p>
            <p>{t.hero.degree}</p>
          </div>
        </div>
        <p className="intro-available"><span aria-hidden="true" />{t.hero.available}</p>
        <div className="intro-actions">
          <a className="btn btn-primary" href={`mailto:${contact.email}`}><FiMail aria-hidden="true" /> {t.hero.write}</a>
          <a className="btn btn-ghost" href={contact.linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn <FiArrowUpRight className="icon-arrow" aria-hidden="true" /></a>
        </div>
      </aside>
    </section>
  );
}
