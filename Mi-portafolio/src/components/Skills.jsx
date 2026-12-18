import { projects } from '../data/projects';
import useT from '../i18n/useT';

const GROUPS = [
  { id: 'backend', items: ['Node.js', 'Express', 'Python', 'FastAPI', 'WebSocket', 'Microservicios'] },
  { id: 'data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma', 'Supabase'] },
  { id: 'frontend', items: ['React', 'TypeScript', 'JavaScript', 'Vite', 'Tailwind CSS', 'HTML y CSS'] },
  { id: 'infra', items: ['Docker', 'Vercel', 'Git y GitHub', 'GitHub Actions', 'Linux / VPS', 'Figma', 'Scrum'] },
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
  const { t } = useT();
  return (
    <section id="stack" className="skills wrap" aria-labelledby="stack-title">
      <h2 id="stack-title" className="section-title" data-reveal="title"><span>{t.skills.title}</span></h2>
      <p className="section-lede" data-reveal="fade">{t.skills.lede}</p>
      <div className="skills-grid">
        {GROUPS.map((g, i) => (
          <div key={g.id} className="skills-group" data-reveal="list" style={{ '--i': i }}>
            <h3>{t.skills.groups[g.id]}</h3>
            <ul>
              {g.items.map((item, j) => {
                const used = usedIn(item);
                return (
                  <li key={item} style={{ '--j': j }}>
                    <span className="skill-name">{t.skills.items[item] ?? item}</span>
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
