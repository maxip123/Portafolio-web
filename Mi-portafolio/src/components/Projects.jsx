import { useEffect, useRef, useState } from 'react';
import { FiChevronDown, FiExternalLink, FiX } from 'react-icons/fi';
import { projects } from '../data/projects';
import useT from '../i18n/useT';

const REDUCED = '(prefers-reduced-motion: reduce)';

/* Video de demo (hecho con Remotion, en videos/): sin sonido y en bucle. Se reproduce
   solo mientras está en pantalla; con movimiento reducido espera a que se toque play. */
function DemoVideo({ demo, label }) {
  const video = useRef(null);
  const [manual, setManual] = useState(() => window.matchMedia(REDUCED).matches || !('IntersectionObserver' in window));

  useEffect(() => {
    const el = video.current;
    if (!el || manual) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => setManual(true));
        else el.pause();
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [manual]);

  return (
    <video
      ref={video}
      className="demo-video"
      src={`/demos/${demo}.mp4`}
      poster={`/demos/${demo}.jpg`}
      muted
      loop
      playsInline
      preload={manual ? 'metadata' : 'none'}
      controls={manual}
      aria-label={label}
      width="1920"
      height="1080"
    />
  );
}

/* Visor de capturas: un <dialog> nativo maneja el foco y la tecla Escape. */
function Shots({ project }) {
  const { t, tr } = useT();
  const dialog = useRef(null);
  const [active, setActive] = useState(null);
  const open = (shot) => { setActive(shot); dialog.current?.showModal(); };
  return (
    <>
      <ul className="shots" aria-label={t.projects.shots(project.name)}>
        {project.shots.map((s) => (
          <li key={s.src} className={s.mobile ? 'is-mobile' : ''}>
            <button type="button" onClick={() => open(s)} aria-label={t.projects.enlarge(tr(s.alt))}>
              <img src={s.src} alt="" loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} className="shot-viewer" onClose={() => setActive(null)} onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        {active && (
          <figure>
            <img src={active.src} alt={tr(active.alt)} />
            <figcaption>{tr(active.alt)}</figcaption>
          </figure>
        )}
        <button type="button" className="shot-close" onClick={() => dialog.current.close()} aria-label={t.projects.close}><FiX /></button>
      </dialog>
    </>
  );
}

function Detail({ project }) {
  const { t, tr } = useT();
  return (
    <div className={`detail ${project.demo ? '' : 'is-compact'}`}>
      <div className="detail-copy">
        <p className="detail-client">{tr(project.clientLong)}</p>
        <p className="detail-summary">{tr(project.summary)}</p>
        {project.notes.length > 0 && (
          <ul className="detail-notes">
            {project.notes.map((n) => <li key={n.es}>{tr(n)}</li>)}
          </ul>
        )}
        <ul className="detail-stack" aria-label={t.projects.stack}>
          {project.stack.map((t) => <li key={t}>{t}</li>)}
        </ul>
        {project.liveUrl ? (
          <a className="btn btn-ghost" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            {t.projects.live} <FiExternalLink className="icon-arrow" aria-hidden="true" />
          </a>
        ) : (
          <p className="detail-pending">{t.projects.pending}</p>
        )}
      </div>
      {project.demo && (
        <div className="detail-demo">
          <div className="demo-frame">
            <div className="demo-frame-bar">
              <span>{t.projects.demo}</span>
              <span>{t.projects.sample}</span>
            </div>
            <DemoVideo demo={project.demo} label={tr(project.demoLabel)} />
          </div>
        </div>
      )}
      <div className="detail-shots">
        <Shots project={project} />
      </div>
    </div>
  );
}

function Row({ project, index, open, onToggle }) {
  const { t, tr } = useT();
  const panelId = `detail-${project.id}`;
  return (
    <li className={`entry ${open ? 'is-open' : ''}`} style={{ '--i': index }}>
      <h3 className="entry-heading">
        <button type="button" className="entry-row" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
          <span className="cell cell-name">
            {project.logo ? <img src={project.logo} alt="" className="entry-logo" /> : <span className="entry-logo is-blank" aria-hidden="true">{project.name.slice(0, 3).toUpperCase()}</span>}
            {project.name}
          </span>
          <span className="cell cell-client">{tr(project.client)}</span>
          <span className="cell cell-solves">{tr(project.solves)}</span>
          <span className="cell cell-stack">{project.stackShort}</span>
          <span className="cell cell-status"><span className={`status status-${project.status}`}>{t.projects.status[project.status]}</span></span>
          <FiChevronDown className="entry-chevron" aria-hidden="true" />
        </button>
      </h3>
      <div className="entry-panel" id={panelId} role="region" aria-label={project.name} hidden={!open}>
        <div className="entry-panel-inner">{open && <Detail project={project} />}</div>
      </div>
    </li>
  );
}

export default function Projects() {
  const { t } = useT();
  const [openIds, setOpenIds] = useState([]);
  const toggle = (id) => setOpenIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
  return (
    <section id="proyectos" className="register" aria-labelledby="register-title">
      <h2 id="register-title" className="sr-only">{t.projects.title}</h2>
      <div className="register-head" aria-hidden="true">
        {t.projects.head.map((h) => <span key={h}>{h}</span>)}
      </div>
      <ol className="register-list">
        {projects.map((p, i) => (
          <Row key={p.id} project={p} index={i} open={openIds.includes(p.id)} onToggle={() => toggle(p.id)} />
        ))}
      </ol>
    </section>
  );
}
