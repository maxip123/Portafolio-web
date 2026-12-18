import { projects } from '../data/projects';

const GROUPS = [
  { name: 'Backend y APIs', items: ['Node.js', 'Express', 'Python', 'FastAPI', 'WebSocket', 'Microservicios'] },
  { name: 'Bases de datos', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma', 'Supabase'] },
  { name: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'Vite', 'Tailwind CSS', 'HTML y CSS'] },
  { name: 'Infraestructura y trabajo', items: ['Docker', 'Vercel', 'Git y GitHub', 'GitHub Actions', 'Linux / VPS', 'Figma', 'Scrum'] },
];

/* Qué proyecto del registro usa cada tecnología, para que el stack se pueda comprobar. */
const MATCH = {
  'Node.js': /Express/,
  Express: /Express/,
  PostgreSQL: /PostgreSQL/,
  Prisma: /Prisma/,
  Supabase: /Supabase/,
  React: /^React/,
  TypeScript: /TypeScript/,
  Vite: /^Vite/,
  'Tailwind CSS': /Tailwind/,
  Docker: /Docker/,
  Vercel: /Vercel/,
  'GitHub Actions': /GitHub Actions/,
};

function usedIn(tech) {
  const re = MATCH[tech];
  if (!re) return [];
  return projects.filter((p) => p.stack.some((s) => re.test(s))).map((p) => p.name);
}

export default function Skills() {
  return (
    <section id="stack" className="skills wrap" aria-labelledby="stack-title">
      <h2 id="stack-title" className="section-title" data-reveal="title"><span>Stack</span></h2>
      <p className="section-lede" data-reveal="fade">Las tecnologías con las que trabajo y en qué proyectos de arriba las usé.</p>
      <div className="skills-grid">
        {GROUPS.map((g, i) => (
          <div key={g.name} className="skills-group" data-reveal="list" style={{ '--i': i }}>
            <h3>{g.name}</h3>
            <ul>
              {g.items.map((t, j) => {
                const used = usedIn(t);
                return (
                  <li key={t} style={{ '--j': j }}>
                    <span className="skill-name">{t}</span>
                    {used.length > 0 && <span className="skill-used">{used.join(' · ')}</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
