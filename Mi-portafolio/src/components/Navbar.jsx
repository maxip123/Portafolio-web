import { useEffect, useState } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiMenu, FiX } from 'react-icons/fi';
import { contact } from '../data/contact';
import useT from '../i18n/useT';
import useLanguage, { LANGUAGES } from '../store/useLanguage';

const LINKS = [
  { href: '#proyectos', key: 'projects' },
  { href: '#sobre-mi', key: 'about' },
  { href: '#stack', key: 'stack' },
  { href: '#contacto', key: 'contact' },
];

/* Selector ES / EN: dos botones con aria-pressed; el activo se marca con la pastilla terracota. */
function LanguageSwitch() {
  const { t, lang } = useT();
  const setLang = useLanguage((s) => s.setLang);
  return (
    <div className="lang-switch" role="group" aria-label={t.language.label} data-lang={lang}>
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={lang === code}
          aria-label={t.language[code]}
          lang={code}
          onClick={() => setLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const { t } = useT();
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
        <div className="topbar-right">
          <nav id="topbar-nav" className={`topbar-nav ${open ? 'is-open' : ''}`} aria-label={t.nav.main}>
            <ul>
              {LINKS.map((l) => (
                <li key={l.href}><a href={l.href} onClick={() => setOpen(false)}>{t.nav[l.key]}</a></li>
              ))}
            </ul>
            <ul className="topbar-social">
              <li><a href={`mailto:${contact.email}`} aria-label="Email"><FiMail /></a></li>
              <li><a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub /></a></li>
              <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FiLinkedin /></a></li>
            </ul>
          </nav>
          <LanguageSwitch />
          <button type="button" className="topbar-toggle" aria-expanded={open} aria-controls="topbar-nav" onClick={() => setOpen(!open)}>
            {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
            <span className="sr-only">{t.nav.menu}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
