import { FiArrowUpRight, FiLinkedin, FiMail } from 'react-icons/fi';
import { contact } from '../data/contact';
import portrait from '../assets/c998cb71-0393-4104-87c4-b1377df5fcc2.jpg';

export default function Hero() {
  return (
    <section id="inicio" className="intro wrap" aria-labelledby="intro-title">
      <div className="intro-main">
        <h1 id="intro-title">
          Sistemas de gestión para negocios <em>reales</em>.
        </h1>
        <p className="intro-lede">
          Abrí cada fila del registro: adentro hay un video del sistema funcionando, capturas reales y cómo está construido.
        </p>
      </div>
      <aside className="intro-id" aria-label="Datos de contacto">
        <img src={portrait} alt="Maximiliano Prieto" className="intro-portrait" width="72" height="72" />
        <div>
          <p className="intro-name">Maximiliano Prieto</p>
          <p>Desarrollador full stack · Tucumán, Argentina</p>
          <p>Técnico Universitario en Programación, UTN</p>
          <p className="intro-available"><span aria-hidden="true" />Disponible para empleo y proyectos freelance</p>
        </div>
        <div className="intro-actions">
          <a className="btn btn-primary" href={`mailto:${contact.email}`}><FiMail aria-hidden="true" /> Escribime</a>
          <a className="btn btn-ghost" href={contact.linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn <FiArrowUpRight aria-hidden="true" /></a>
        </div>
      </aside>
    </section>
  );
}
