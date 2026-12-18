import aboutImg from '../assets/73fe4d21-0aad-4e55-b46a-e2c3da0bc70d.jpg';

export default function About() {
  return (
    <section id="sobre-mi" className="about wrap" aria-labelledby="about-title">
      <h2 id="about-title" className="section-title">Sobre mí</h2>
      <div className="about-grid">
        <div className="about-copy">
          <p className="about-lead">
            Soy Técnico Universitario en Programación por la UTN Facultad Regional Tucumán. Me gusta el trabajo
            completo: entender cómo funciona el negocio, modelar los datos y llegar hasta la pantalla que usa la gente.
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
        <figure className="about-figure">
          <img src={aboutImg} alt="Maximiliano presentando su proyecto final en la UTN" loading="lazy" />
          <figcaption>Presentación del proyecto final · UTN Regional Tucumán</figcaption>
        </figure>
      </div>
    </section>
  );
}
