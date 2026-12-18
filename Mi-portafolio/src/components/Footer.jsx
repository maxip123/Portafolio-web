import { FiArrowUpRight, FiGithub, FiLinkedin } from 'react-icons/fi';
import { contact } from '../data/contact';
import useT from '../i18n/useT';

export default function Footer() {
  const { t } = useT();
  return (
    <footer id="contacto" className="closing" aria-labelledby="closing-title">
      <div className="wrap">
        <div className="closing-grid">
          <div>
            <h2 id="closing-title" className="closing-title" data-reveal="title"><span>{t.closing.title}</span></h2>
            <p className="closing-lede">
              {t.closing.lede}
            </p>
          </div>
          <div className="closing-contact">
            <a className="closing-mail" data-reveal="underline" href={`mailto:${contact.email}`}>
              <span className="closing-mail-text">{contact.email}</span> <FiArrowUpRight className="icon-arrow" aria-hidden="true" />
            </a>
            <ul className="closing-links">
              <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn</a></li>
              <li><a href={contact.github} target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" /> GitHub</a></li>
            </ul>
          </div>
        </div>
        <p className="closing-meta">© {new Date().getFullYear()} Maximiliano Prieto · Tucumán, Argentina</p>
      </div>
    </footer>
  );
}
