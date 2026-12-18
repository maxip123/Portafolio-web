import { useMemo, useState } from 'react';
import { FiAlertCircle, FiDollarSign, FiSearch, FiTrendingDown, FiUsers, FiActivity } from 'react-icons/fi';
import DemoTabs from './DemoTabs';

const DISCIPLINES = { 'Kick Boxing': 25000, 'Jiu-Jitsu': 28000, Boxeo: 22000, MMA: 30000 };

const day = 86400000;
const now = Date.now();
/* Personas inventadas: las mismas de las capturas, ninguna es alumno real del gimnasio. */
const STUDENTS = [
  { id: 1, name: 'Tomás Herrera', prof: 'Martín Ferreyra', disc: 'Kick Boxing', blood: 'A+', due: now + 12 * day, active: true },
  { id: 2, name: 'Facundo Molina', prof: 'Martín Ferreyra', disc: 'Kick Boxing', blood: 'AB+', due: now - 4 * day, active: true },
  { id: 3, name: 'Valentina Ruiz', prof: 'Lucas Ibáñez', disc: 'Jiu-Jitsu', blood: 'O+', due: now + 20 * day, active: true },
  { id: 4, name: 'Camila Navarro', prof: 'Germán Toledo', disc: 'Boxeo', blood: 'O-', due: now - 9 * day, active: true },
  { id: 5, name: 'Joaquín Acosta', prof: 'Rocío Paz', disc: 'MMA', blood: 'B+', due: now + 3 * day, active: true },
  { id: 6, name: 'Sofía Quiroga', prof: 'Lucas Ibáñez', disc: 'Jiu-Jitsu', blood: 'A-', due: now - 1 * day, active: true },
  { id: 7, name: 'Esteban Luna', prof: 'Martín Ferreyra', disc: 'Kick Boxing', blood: 'O+', due: now - 60 * day, active: false },
];

const MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
const BASE_INCOME = [78000, 105000, 102000, 128000, 100000, 157000, 130000, 153000, 183000, 157000, 157000, 164000];

const money = (n) => `$ ${Math.round(n).toLocaleString('es-AR')}`;
const date = (t) => new Date(t).toLocaleDateString('es-AR', { day: 'numeric', month: 'numeric', year: 'numeric' });

/* Como en el backend real: "al día" se deriva del vencimiento, no se guarda. */
const statusOf = (s) => (!s.active ? 'inactivo' : s.due >= now ? 'al-dia' : 'pendiente');
const STATUS_LABEL = { 'al-dia': 'Al día', pendiente: 'Pendiente', inactivo: 'Inactivo' };

function Kpis({ students, income }) {
  const pending = students.filter((s) => statusOf(s) === 'pendiente').length;
  const cards = [
    { label: 'Alumnos activos', value: students.filter((s) => s.active).length, icon: <FiUsers />, tone: 'red' },
    { label: 'Ingresos (mes)', value: money(income), icon: <FiDollarSign />, tone: 'green' },
    { label: 'Gastos (mes)', value: money(58000), icon: <FiTrendingDown />, tone: 'orange' },
    { label: 'Pagos pendientes', value: pending, icon: <FiAlertCircle />, tone: 'alert' },
    { label: 'Clases hoy', value: 3, icon: <FiActivity />, tone: 'blue' },
  ];
  return (
    <div className="lf-kpis">
      {cards.map((c) => (
        <div key={c.label} className={`lf-kpi tone-${c.tone}`}>
          <span className="lf-kpi-icon" aria-hidden="true">{c.icon}</span>
          <span className="lf-kpi-label">{c.label}</span>
          <b>{c.value}</b>
        </div>
      ))}
    </div>
  );
}

function Chart({ income }) {
  const month = new Date().getMonth();
  const values = BASE_INCOME.map((v, i) => (i === month ? income : i > month ? 0 : v));
  const [focus, setFocus] = useState(month);
  const max = Math.max(...values, 1);
  const total = values.reduce((a, b) => a + b, 0);
  return (
    <div className="lf-chart-card">
      <div className="lf-chart-head">
        <h5>Ingresos mensuales</h5>
        <span>Total {new Date().getFullYear()}: <b>{money(total)}</b></span>
      </div>
      <div className="lf-chart" role="list">
        {values.map((v, i) => (
          <button
            key={MONTHS[i]}
            type="button"
            role="listitem"
            className={`lf-bar ${focus === i ? 'is-focus' : ''}`}
            onMouseEnter={() => setFocus(i)}
            onFocus={() => setFocus(i)}
            aria-label={`${MONTHS[i]}: ${v ? money(v) : 'sin datos'}`}
          >
            <span className="lf-bar-val">{v ? `${Math.round(v / 1000)}k` : ''}</span>
            <span className="lf-bar-fill" style={{ height: `${(v / max) * 100}%` }} />
            <span className="lf-bar-month">{MONTHS[i]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Students({ students, onPay }) {
  const [q, setQ] = useState('');
  const [disc, setDisc] = useState('');
  const [onlyPending, setOnlyPending] = useState(false);
  const pending = students.filter((s) => statusOf(s) === 'pendiente').length;
  const rows = students.filter((s) =>
    (!q || s.name.toLowerCase().includes(q.toLowerCase())) &&
    (!disc || s.disc === disc) &&
    (!onlyPending || statusOf(s) === 'pendiente'));
  return (
    <div className="lf-students">
      <div className="lf-filters">
        <label className="lf-search">
          <FiSearch aria-hidden="true" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por nombre" aria-label="Buscar alumno por nombre" />
        </label>
        <select value={disc} onChange={(e) => setDisc(e.target.value)} aria-label="Filtrar por disciplina">
          <option value="">Todas las disciplinas</option>
          {Object.keys(DISCIPLINES).map((d) => <option key={d}>{d}</option>)}
        </select>
        <button type="button" className="lf-pending-toggle" aria-pressed={onlyPending} onClick={() => setOnlyPending(!onlyPending)}>
          {pending} {pending === 1 ? 'pendiente' : 'pendientes'}
        </button>
      </div>
      <div className="lf-table-wrap">
        <table className="lf-table">
          <thead><tr><th scope="col">Nombre</th><th scope="col" className="lf-hide-sm">Profesor</th><th scope="col">Disciplina</th><th scope="col" className="lf-hide-sm">Grupo</th><th scope="col">Estado</th><th scope="col">Vencimiento</th><th scope="col"><span className="sr-only">Acciones</span></th></tr></thead>
          <tbody>
            {rows.map((s) => {
              const st = statusOf(s);
              return (
                <tr key={s.id}>
                  <td className="lf-name">{s.name}</td>
                  <td className="lf-hide-sm">{s.prof}</td>
                  <td>{s.disc}</td>
                  <td className="lf-hide-sm">{s.blood}</td>
                  <td><span className={`lf-badge ${st}`}>{STATUS_LABEL[st]}</span></td>
                  <td className={st === 'pendiente' ? 'lf-overdue' : ''}>{date(s.due)}</td>
                  <td>{st === 'pendiente' && <button type="button" className="lf-pay" onClick={() => onPay(s.id)}>Registrar pago</button>}</td>
                </tr>
              );
            })}
            {rows.length === 0 && <tr><td colSpan={7} className="lf-empty">Ningún alumno coincide con la búsqueda.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const SLOTS = ['18:00 a 19:00', '19:00 a 20:00', '20:00 a 21:00'];
const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const GRID = {
  Lunes: ['Kick Boxing', 'Jiu-Jitsu', 'Boxeo'],
  Martes: ['MMA', 'Kick Boxing', null],
  Miércoles: ['Kick Boxing', 'Jiu-Jitsu', 'Boxeo'],
  Jueves: ['MMA', 'Kick Boxing', null],
  Viernes: ['Kick Boxing', 'Jiu-Jitsu', 'Boxeo'],
  Sábado: [null, 'Kick Boxing', null],
};
const PROF = { 'Kick Boxing': 'Sensei: Martín Ferreyra', 'Jiu-Jitsu': 'Profe: Lucas Ibáñez', Boxeo: 'Profe: Germán Toledo', MMA: 'Coach: Rocío Paz' };

function Schedule() {
  return (
    <div className="lf-table-wrap">
      <table className="lf-schedule">
        <caption>Horarios de clases</caption>
        <thead><tr><th scope="col"><span className="sr-only">Día</span></th>{SLOTS.map((s) => <th key={s} scope="col">{s}</th>)}</tr></thead>
        <tbody>
          {DAYS.map((d) => (
            <tr key={d}>
              <th scope="row">{d}</th>
              {GRID[d].map((c, i) => (
                <td key={i}>{c ? <><b>{c}</b><small>{PROF[c]}</small></> : <span aria-label="Sin clase">—</span>}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function LomasDemo() {
  const [tab, setTab] = useState('alumnos');
  const [students, setStudents] = useState(STUDENTS);
  const [paid, setPaid] = useState(0);
  const income = 164000 + paid;

  const onPay = (id) => {
    const s = students.find((x) => x.id === id);
    setPaid((p) => p + DISCIPLINES[s.disc]);
    setStudents((list) => list.map((x) => (x.id === id ? { ...x, due: now + 31 * day } : x)));
  };
  const recent = useMemo(() => students.filter((s) => s.due === now + 31 * day), [students]);

  return (
    <div className="demo-app lf-app">
      <div className="lf-top">
        <span className="lf-brand">Lomas Fight · Admin</span>
        <DemoTabs
          id="lf"
          value={tab}
          onChange={setTab}
          tabs={[{ id: 'alumnos', label: 'Alumnos' }, { id: 'panel', label: 'Panel' }, { id: 'horarios', label: 'Horarios' }]}
        />
      </div>
      <div className="lf-body" role="tabpanel" id={`lf-panel-${tab}`} aria-labelledby={`lf-tab-${tab}`}>
        {tab === 'panel' && <><Kpis students={students} income={income} /><Chart income={income} /></>}
        {tab === 'alumnos' && <Students students={students} onPay={onPay} />}
        {tab === 'horarios' && <Schedule />}
      </div>
      {recent.length > 0 && (
        <div className="lf-foot" role="status">
          {recent.length} {recent.length === 1 ? 'pago registrado' : 'pagos registrados'}: el vencimiento se corrió 31 días y los ingresos del mes llegan a {money(income)}.
          {tab !== 'panel' && <button type="button" className="demo-link" onClick={() => setTab('panel')}>Ver el panel</button>}
        </div>
      )}
    </div>
  );
}
