import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Skills from './components/Skills';
import Footer from './components/Footer';
import useReveal from './hooks/useReveal';

function App() {
  useReveal();
  return (
    <>
      <a className="skip-link" href="#proyectos">Saltar a los proyectos</a>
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
