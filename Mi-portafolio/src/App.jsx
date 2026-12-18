import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Skills from './components/Skills';
import Footer from './components/Footer';
import useReveal from './hooks/useReveal';
import useT from './i18n/useT';

const TITLES = {
  es: 'Maximiliano Prieto — Desarrollador Fullstack',
  en: 'Maximiliano Prieto — Full Stack Developer',
};

function App() {
  useReveal();
  const { t, lang } = useT();

  // El idioma del documento sigue al selector, para lectores de pantalla y traductores del navegador.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TITLES[lang];
  }, [lang]);

  return (
    <>
      <a className="skip-link" href="#proyectos">{t.skip}</a>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
      </main>
      <Footer />
    </>
  );
}

export default App;
