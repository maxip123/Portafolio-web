import { FiArrowUpRight, FiGithub, FiLinkedin } from 'react-icons/fi';
import { contact } from '../data/contact';

export default function Footer() {
  return (
    <footer id="contacto" className="closing" aria-labelledby="closing-title">
      <div className="wrap">
        <h2 id="closing-title" className="closing-title">¿Tenés un sistema en mente?</h2>
        <p className="closing-lede">
          Busco sumarme a un equipo de desarrollo y también tomo proyectos freelance. Contame qué necesitás.
        </p>
        <a className="closing-mail" href={`mailto:${contact.email}`}>
          {contact.email} <FiArrowUpRight aria-hidden="true" />
        </a>
        <ul className="closing-links">
          <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn</a></li>
          <li><a href={contact.github} target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" /> GitHub</a></li>
        </ul>
        <p className="closing-meta">© {new Date().getFullYear()} Maximiliano Prieto · Tucumán, Argentina</p>
      </div>
    </footer>
  );
}
