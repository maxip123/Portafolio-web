import { useState } from 'react';
import { FiCheck, FiCopy, FiMinus, FiPlus, FiRotateCcw, FiX } from 'react-icons/fi';
import DemoTabs from './DemoTabs';

const PLAN = [
  { name: 'Sentadilla', sets: 4, reps: 8, rest: '1:30', start: 50, best: 55 },
  { name: 'Press de banca', sets: 4, reps: 8, rest: '1:30', start: 37.5, best: 40 },
  { name: 'Remo con barra', sets: 3, reps: 10, rest: '1:00', start: 30, best: 35 },
];

const kg = (n) => `${n.toLocaleString('es-AR')} kg`;

/* Sesión del alumno: registra series, detecta récords y permite deshacer. */
function Session() {
  const [ex, setEx] = useState(0);
  const [logs, setLogs] = useState(PLAN.map(() => []));
  const [weight, setWeight] = useState(PLAN[0].start);
  const [best, setBest] = useState(PLAN.map((p) => p.best));
  const [pr, setPr] = useState(null);

  const finished = ex >= PLAN.length;
  const current = PLAN[ex];
  const done = finished ? 0 : logs[ex].length;

  const logSet = () => {
    const next = logs.map((l, i) => (i === ex ? [...l, weight] : l));
    setLogs(next);
    if (weight > best[ex]) {
      setPr({ ex, weight, before: best[ex] });
      setBest(best.map((b, i) => (i === ex ? weight : b)));
    } else {
      setPr(null);
    }
    if (next[ex].length === current.sets) {
      const n = ex + 1;
      setEx(n);
      if (n < PLAN.length) setWeight(PLAN[n].start);
    }
  };
  const undo = () => {
    const i = done === 0 && ex > 0 ? ex - 1 : ex;
    if (i >= PLAN.length || logs[i].length === 0) return;
    setLogs(logs.map((l, k) => (k === i ? l.slice(0, -1) : l)));
    setEx(i);
    setWeight(logs[i][logs[i].length - 1]);
    if (pr && pr.ex === i) {
      setBest(best.map((b, k) => (k === i ? pr.before : b)));
      setPr(null);
    }
  };
  const restart = () => {
    setEx(0); setLogs(PLAN.map(() => [])); setWeight(PLAN[0].start); setBest(PLAN.map((p) => p.best)); setPr(null);
  };
  const totalDone = logs.reduce((a, l) => a + l.length, 0);
  const canUndo = totalDone > 0;

  return (
    <div className="tos-phone-stage">
      <div className="tos-phone">
        <div className="tos-session-head">
          <span>Plan fuerza · Lunes</span>
          <span>{Math.min(ex + 1, PLAN.length)}/{PLAN.length}</span>
        </div>
        <div className="tos-segments" aria-hidden="true">
          {PLAN.map((p, i) => <i key={p.name} className={i < ex ? 'is-done' : i === ex ? 'is-current' : ''} />)}
        </div>

        {finished ? (
          <div className="tos-finished">
            <h4>Sesión completa</h4>
            <p>{totalDone} series registradas{best.some((b, i) => b > PLAN[i].best) ? ', con récord nuevo' : ''}.</p>
            <button type="button" className="tos-btn-marker" onClick={restart}><FiRotateCcw aria-hidden="true" /> Volver a empezar</button>
          </div>
        ) : (
          <>
            <div className="tos-ex">
              <h4>{current.name}</h4>
              <dl className="tos-figures">
                <div><dt>Series</dt><dd>{current.sets}</dd></div>
                <div><dt>Reps</dt><dd>{current.reps}</dd></div>
                <div><dt>Descanso</dt><dd>{current.rest}</dd></div>
              </dl>
              <p className="tos-best">Mejor marca: {kg(best[ex])}</p>
              {pr && pr.ex === ex && (
                <p className="tos-pr" role="status">¡Nuevo récord! {kg(pr.weight)}, antes {kg(pr.before)}</p>
              )}
            </div>
            <div className="tos-log">
              <div className="tos-weight">
                <button type="button" onClick={() => setWeight(Math.max(0, weight - 2.5))} aria-label="Restar 2,5 kg"><FiMinus /></button>
                <output aria-live="polite">{kg(weight)}</output>
                <button type="button" onClick={() => setWeight(weight + 2.5)} aria-label="Sumar 2,5 kg"><FiPlus /></button>
              </div>
              <button type="button" className="tos-btn-marker tos-set" onClick={logSet}>
                <FiCheck aria-hidden="true" /> Serie {done + 1}
              </button>
            </div>
            {pr && pr.ex !== ex && <p className="tos-pr" role="status">¡Nuevo récord en {PLAN[pr.ex].name}! {kg(pr.weight)}</p>}
          </>
        )}
        <button type="button" className="tos-undo" onClick={undo} disabled={!canUndo}>Deshacer última serie</button>
      </div>
      <p className="demo-aside">Probá subir el peso por encima de la mejor marca y registrar la serie.</p>
    </div>
  );
}

const STUDENTS = [
  { name: 'Sofía Ríos', goal: 'Ganar fuerza', week: 3, paid: true },
  { name: 'Martín Paz', goal: 'Hipertrofia', week: 5, paid: true },
  { name: 'Valentina Gómez', goal: 'Correr 10K', week: 2, paid: false },
  { name: 'Tomás Ledesma', goal: 'Bajar de peso', week: 6, paid: true },
  { name: 'Camila Herrera', goal: 'Volver a entrenar', week: 1, paid: false },
];

function Panel() {
  const [students, setStudents] = useState(STUDENTS);
  const [copied, setCopied] = useState(false);
  const toggle = (name) => setStudents((s) => s.map((x) => (x.name === name ? { ...x, paid: !x.paid } : x)));
  const today = new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
  return (
    <div className="tos-desk">
      <h4 className="tos-date">{today}</h4>
      <div className="tos-strip">
        <div><b>{students.length}</b><span>Alumnos</span></div>
        <div><b>34</b><span>Sesiones este mes</span></div>
        <div className="tos-link">
          <span>Link para tus alumnos</span>
          <span className="tos-link-row">
            <code>traineros.com.ar/lucia-mendez/login</code>
            <button type="button" onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1600); }}>
              <FiCopy aria-hidden="true" /> {copied ? 'Copiado' : 'Copiar'}
            </button>
          </span>
        </div>
      </div>
      <table className="tos-table">
        <caption>Últimos alumnos</caption>
        <thead><tr><th scope="col">Semana</th><th scope="col">Alumno</th><th scope="col" className="tos-hide-sm">Objetivo</th><th scope="col">Estado</th></tr></thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.name} className={s.paid ? '' : 'is-pending'}>
              <td className="tos-week"><b>{s.week}</b>/8</td>
              <td>{s.name}</td>
              <td className="tos-hide-sm">{s.goal}</td>
              <td>
                <button type="button" className={`tos-status ${s.paid ? 'ok' : 'due'}`} onClick={() => toggle(s.name)} aria-label={`${s.name}: ${s.paid ? 'al día' : 'pendiente'}. Cambiar estado`}>
                  <i aria-hidden="true" />{s.paid ? 'Al día' : 'Pendiente'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="demo-aside tos-aside-light">Tocá un estado para marcar el cobro.</p>
    </div>
  );
}

const LIBRARY = [
  { name: 'Press de banca', muscle: 'Pecho', sets: 4, reps: 8 },
  { name: 'Aperturas con mancuernas', muscle: 'Pecho', sets: 3, reps: 12 },
  { name: 'Dominadas', muscle: 'Espalda', sets: 4, reps: 6 },
  { name: 'Remo con barra', muscle: 'Espalda', sets: 3, reps: 10 },
  { name: 'Sentadilla', muscle: 'Piernas', sets: 4, reps: 8 },
  { name: 'Peso muerto rumano', muscle: 'Piernas', sets: 3, reps: 10 },
  { name: 'Press militar', muscle: 'Hombros', sets: 4, reps: 8 },
  { name: 'Elevaciones laterales', muscle: 'Hombros', sets: 3, reps: 15 },
];
const MUSCLES = ['Todos', 'Pecho', 'Espalda', 'Piernas', 'Hombros'];

function Builder() {
  const [filter, setFilter] = useState('Todos');
  const [routine, setRoutine] = useState(['Press de banca', 'Press militar', 'Elevaciones laterales']);
  const items = routine.map((n) => LIBRARY.find((l) => l.name === n));
  const minutes = Math.round(items.reduce((a, e) => a + e.sets * 2.2, 0));
  const visible = LIBRARY.filter((l) => filter === 'Todos' || l.muscle === filter);
  return (
    <div className="tos-desk tos-builder">
      <div className="tos-builder-head">
        <h4 className="tos-date">Empuje · semana 3</h4>
        <span>{items.length} ejercicios · {minutes} min est.</span>
      </div>
      <div className="tos-builder-cols">
        <div>
          <div className="tos-chips" role="group" aria-label="Filtrar por músculo">
            {MUSCLES.map((m) => <button key={m} type="button" aria-pressed={filter === m} onClick={() => setFilter(m)}>{m}</button>)}
          </div>
          <ul className="tos-lib">
            {visible.map((l) => {
              const added = routine.includes(l.name);
              return (
                <li key={l.name}>
                  <span>{l.name}<small>{l.muscle}</small></span>
                  <button type="button" disabled={added} onClick={() => setRoutine([...routine, l.name])} aria-label={`Agregar ${l.name}`}>
                    {added ? <FiCheck /> : <FiPlus />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="tos-blocks">
          <h5>Bloque A</h5>
          {items.length === 0 && <p className="tos-empty">Agregá ejercicios desde la lista.</p>}
          {items.map((e, i) => (
            <div key={e.name} className="tos-block-item">
              <span className="tos-tag">A{i + 1}</span>
              <span>{e.name}</span>
              <b>{e.sets} × {e.reps}</b>
              <button type="button" onClick={() => setRoutine(routine.filter((n) => n !== e.name))} aria-label={`Quitar ${e.name}`}><FiX /></button>
            </div>
          ))}
          <p className="tos-drop">En la app se arrastran; acá se suman con +.</p>
        </div>
      </div>
    </div>
  );
}

export default function TrainerDemo() {
  const [tab, setTab] = useState('sesion');
  return (
    <div className="demo-app tos-app">
      <div className="tos-bar">
        <span className="tos-brand">TrainerOS</span>
        <DemoTabs
          id="tos"
          value={tab}
          onChange={setTab}
          tabs={[{ id: 'sesion', label: 'Sesión del alumno' }, { id: 'panel', label: 'Panel' }, { id: 'rutina', label: 'Armar rutina' }]}
        />
      </div>
      <div className="tos-body" role="tabpanel" id={`tos-panel-${tab}`} aria-labelledby={`tos-tab-${tab}`}>
        {tab === 'sesion' && <Session />}
        {tab === 'panel' && <Panel />}
        {tab === 'rutina' && <Builder />}
      </div>
    </div>
  );
}
