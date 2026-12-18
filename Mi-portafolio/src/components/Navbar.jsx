import { useEffect, useState } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiMenu, FiX } from 'react-icons/fi';
import { contact } from '../data/contact';

const LINKS = [
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#stack', label: 'Stack' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`topbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="wrap topbar-inner">
        <a href="#inicio" className="topbar-name">Maximiliano Prieto</a>
        <button type="button" className="topbar-toggle" aria-expanded={open} aria-controls="topbar-nav" onClick={() => setOpen(!open)}>
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          <span className="sr-only">Menú</span>
        </button>
        <nav id="topbar-nav" className={`topbar-nav ${open ? 'is-open' : ''}`} aria-label="Principal">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}><a href={l.href} onClick={() => setOpen(false)}>{l.label}</a></li>
            ))}
          </ul>
          <ul className="topbar-social">
            <li><a href={`mailto:${contact.email}`} aria-label="Email"><FiMail /></a></li>
            <li><a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub /></a></li>
            <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FiLinkedin /></a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
