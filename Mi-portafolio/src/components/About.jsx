import aboutImg from '../assets/73fe4d21-0aad-4e55-b46a-e2c3da0bc70d.jpg';

export default function About() {
  return (
    <section id="sobre-mi" className="about wrap" aria-labelledby="about-title">
      <h2 id="about-title" className="section-title" data-reveal="title"><span>Sobre mí</span></h2>
      <div className="about-grid">
        <div className="about-copy" data-reveal="fade">
          <p className="about-lead">
            Me recibí de Técnico Universitario en Programación en la UTN Regional Tucumán y hoy estudio
            Ingeniería en Sistemas. Me gusta el trabajo completo: entender cómo funciona el negocio, modelar los datos y llegar hasta la pantalla que usa la gente.
          </p>
          <p>
            Trabajo sobre todo con JavaScript y TypeScript: APIs con Node.js y Express, bases relacionales con
            PostgreSQL y MySQL, e interfaces con React y Vite.
          </p>
          <p>
            En los proyectos freelance participo de todo el ciclo: el relevamiento con el cliente, el modelo de datos,
            la API, el frontend y la puesta en producción. Prefiero soluciones directas, pensadas para la necesidad
            concreta del cliente, sin complejidad de más.
          </p>
        </div>
        <figure className="about-figure" data-reveal="photo">
          <img src={aboutImg} alt="Maximiliano presentando su proyecto final en la UTN" />
          <figcaption>Presentación del proyecto final · UTN Regional Tucumán</figcaption>
        </figure>
      </div>
    </section>
  );
}
