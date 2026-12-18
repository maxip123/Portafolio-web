import { useMemo, useState } from 'react';
import { FiMinus, FiPlus, FiRotateCcw } from 'react-icons/fi';
import DemoTabs from './DemoTabs';

const TEAMS = {
  ADN: { name: 'Argentinos del Norte Azul', club: true },
  DYB: { name: 'Deportivo Yerba Buena' },
  SMT: { name: 'San Martín de Tafí Viejo' },
  UBR: { name: 'Unión Banda del Río Salí' },
  SFA: { name: 'Sportivo Famaillá' },
  ALU: { name: 'Atlético Lules' },
};

/* Fechas 1 a 4 jugadas; la 5 queda programada para que el visitante la cargue. */
const INITIAL_MATCHES = [
  { id: 1, fecha: 1, home: 'ADN', away: 'ALU', hg: 5, ag: 1, done: true },
  { id: 2, fecha: 1, home: 'DYB', away: 'SFA', hg: 3, ag: 2, done: true },
  { id: 3, fecha: 1, home: 'SMT', away: 'UBR', hg: 2, ag: 2, done: true },
  { id: 4, fecha: 2, home: 'ADN', away: 'SFA', hg: 4, ag: 2, done: true },
  { id: 5, fecha: 2, home: 'ALU', away: 'UBR', hg: 1, ag: 3, done: true },
  { id: 6, fecha: 2, home: 'DYB', away: 'SMT', hg: 2, ag: 1, done: true },
  { id: 7, fecha: 3, home: 'ADN', away: 'UBR', hg: 3, ag: 3, done: true },
  { id: 8, fecha: 3, home: 'SFA', away: 'SMT', hg: 1, ag: 4, done: true },
  { id: 9, fecha: 3, home: 'ALU', away: 'DYB', hg: 0, ag: 2, done: true },
  { id: 10, fecha: 4, home: 'ADN', away: 'DYB', hg: 2, ag: 1, done: true },
  { id: 11, fecha: 4, home: 'SMT', away: 'ALU', hg: 5, ag: 2, done: true },
  { id: 12, fecha: 4, home: 'UBR', away: 'SFA', hg: 2, ag: 2, done: true },
  { id: 13, fecha: 5, home: 'ADN', away: 'SMT', hg: 0, ag: 0, done: false, when: 'Vie 19:00 hs', sede: 'Predio Central' },
  { id: 14, fecha: 5, home: 'DYB', away: 'UBR', hg: 0, ag: 0, done: false, when: 'Vie 20:30 hs', sede: 'Polideportivo Yerba Buena' },
  { id: 15, fecha: 5, home: 'SFA', away: 'ALU', hg: 0, ag: 0, done: false, when: 'Sáb 18:00 hs', sede: 'Predio Central' },
];

/* Lo mismo que hace recalcular_clasificacion_division() en la base:
   la tabla se deriva de los partidos finalizados. */
function standings(matches) {
  const rows = Object.fromEntries(
    Object.keys(TEAMS).map((code) => [code, { code, pj: 0, pg: 0, pe: 0, pp: 0, gf: 0, gc: 0, pts: 0 }]),
  );
  for (const m of matches) {
    if (!m.done) continue;
    const h = rows[m.home];
    const a = rows[m.away];
    h.pj++; a.pj++;
    h.gf += m.hg; h.gc += m.ag;
    a.gf += m.ag; a.gc += m.hg;
    if (m.hg > m.ag) { h.pg++; a.pp++; h.pts += 3; }
    else if (m.hg < m.ag) { a.pg++; h.pp++; a.pts += 3; }
    else { h.pe++; a.pe++; h.pts++; a.pts++; }
  }
  return Object.values(rows)
    .map((r) => ({ ...r, dg: r.gf - r.gc }))
    .sort((x, y) => y.pts - x.pts || y.dg - x.dg || y.gf - x.gf || TEAMS[x.code].name.localeCompare(TEAMS[y.code].name));
}

function Crest({ code }) {
  return <span className={`arg-crest ${TEAMS[code].club ? 'is-club' : ''}`} aria-hidden="true">{code}</span>;
}

function Table({ matches, changed }) {
  const rows = useMemo(() => standings(matches), [matches]);
  return (
    <div className="arg-table-wrap">
      <table className="arg-table">
        <caption className="arg-caption">Primera División · Clausura · Zona A</caption>
        <thead>
          <tr>
            <th scope="col">Pos</th>
            <th scope="col" className="arg-left">Equipo</th>
            <th scope="col"><abbr title="Partidos jugados">PJ</abbr></th>
            <th scope="col" className="arg-hide-sm"><abbr title="Ganados">PG</abbr></th>
            <th scope="col" className="arg-hide-sm"><abbr title="Empatados">PE</abbr></th>
            <th scope="col" className="arg-hide-sm"><abbr title="Perdidos">PP</abbr></th>
            <th scope="col" className="arg-hide-sm"><abbr title="Goles a favor">GF</abbr></th>
            <th scope="col" className="arg-hide-sm"><abbr title="Goles en contra">GC</abbr></th>
            <th scope="col"><abbr title="Diferencia de gol">DG</abbr></th>
            <th scope="col"><abbr title="Puntos">PTS</abbr></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.code} className={`${TEAMS[r.code].club ? 'is-club' : ''} ${changed.includes(r.code) ? 'is-changed' : ''}`}>
              <td><span className={`arg-pos pos-${i + 1}`}>{i + 1}</span></td>
              <td className="arg-left">
                <span className="arg-team"><Crest code={r.code} />{TEAMS[r.code].name}{TEAMS[r.code].club && <span className="arg-club">Club</span>}</span>
              </td>
              <td>{r.pj}</td><td className="arg-hide-sm">{r.pg}</td><td className="arg-hide-sm">{r.pe}</td><td className="arg-hide-sm">{r.pp}</td>
              <td className="arg-hide-sm">{r.gf}</td><td className="arg-hide-sm">{r.gc}</td>
              <td className={r.dg > 0 ? 'dg-pos' : r.dg < 0 ? 'dg-neg' : ''}>{r.dg > 0 ? `+${r.dg}` : r.dg}</td>
              <td className="arg-pts">{r.pts}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Stepper({ value, onChange, label }) {
  return (
    <span className="arg-stepper">
      <button type="button" onClick={() => onChange(Math.max(0, value - 1))} aria-label={`Restar gol a ${label}`} disabled={value === 0}><FiMinus /></button>
      <output aria-live="polite" aria-label={`Goles de ${label}`}>{value}</output>
      <button type="button" onClick={() => onChange(Math.min(20, value + 1))} aria-label={`Sumar gol a ${label}`}><FiPlus /></button>
    </span>
  );
}

function Fixture({ matches, onScore, onFinish }) {
  const pending = matches.filter((m) => m.fecha === 5);
  return (
    <div className="arg-fixture">
      <p className="arg-hint">Cargá el resultado de un partido de la fecha 5 y finalizalo: la tabla se recalcula sola.</p>
      {pending.map((m) => (
        <article key={m.id} className="arg-match">
          <header className="arg-match-head">
            <span>Fecha 5 · {m.when}</span>
            {m.done ? <span className="arg-badge done">Finalizado</span> : <span className="arg-badge">Programado</span>}
          </header>
          {TEAMS[m.home].club || TEAMS[m.away].club ? <div className="arg-official">Partido oficial Club Argentinos del Norte</div> : null}
          <div className="arg-match-body">
            <span className="arg-side"><Crest code={m.home} /><span>{TEAMS[m.home].name}</span></span>
            {m.done ? (
              <span className="arg-score">{m.hg} – {m.ag}</span>
            ) : (
              <span className="arg-score-edit">
                <Stepper value={m.hg} label={TEAMS[m.home].name} onChange={(v) => onScore(m.id, 'hg', v)} />
                <Stepper value={m.ag} label={TEAMS[m.away].name} onChange={(v) => onScore(m.id, 'ag', v)} />
              </span>
            )}
            <span className="arg-side is-away"><span>{TEAMS[m.away].name}</span><Crest code={m.away} /></span>
          </div>
          <footer className="arg-match-foot">
            <span>Sede: {m.sede}</span>
            {!m.done && <button type="button" className="arg-finish" onClick={() => onFinish(m)}>Finalizar partido</button>}
          </footer>
        </article>
      ))}
    </div>
  );
}

const CUPS = {
  oro: {
    semis: [['Argentinos del Norte Azul', 4, 'Unión Banda del Río Salí', 2], ['San Martín de Tafí Viejo', 3, 'Deportivo Yerba Buena', 3, '5-4 pen.']],
    final: ['Argentinos del Norte Azul', null, 'San Martín de Tafí Viejo', null],
  },
  plata: {
    semis: [['Sportivo Famaillá', 2, 'Juventud Alberdi Futsal', 1], ['Atlético Lules', 1, 'Argentinos del Norte Blanco', 3]],
    final: ['Sportivo Famaillá', null, 'Argentinos del Norte Blanco', null],
  },
};

function Bracket() {
  const [cup, setCup] = useState('oro');
  const data = CUPS[cup];
  const Tie = ({ t, final }) => (
    <div className={`arg-tie ${final ? 'is-final' : ''}`}>
      {[0, 2].map((k) => {
        const played = t[1] !== null;
        const win = played && (t[k + 1] > t[3 - k] || (t[k + 1] === t[3 - k] && k === 0 && t[4]));
        return (
          <div key={k} className={`arg-tie-row ${win ? 'is-win' : ''} ${/Argentinos/.test(t[k]) ? 'is-club' : ''}`}>
            <span>{t[k]}</span><b>{played ? t[k + 1] : '–'}</b>
          </div>
        );
      })}
      {t[4] && <small>{t[4]}</small>}
      {final && <small>Final a jugarse</small>}
    </div>
  );
  return (
    <div className="arg-bracket">
      <div className="arg-cup-switch" role="group" aria-label="Copa">
        <button type="button" aria-pressed={cup === 'oro'} onClick={() => setCup('oro')}>Copa Oro</button>
        <button type="button" aria-pressed={cup === 'plata'} onClick={() => setCup('plata')}>Copa Plata</button>
      </div>
      <div className="arg-rounds">
        <div className="arg-round"><h4>Semifinal</h4>{data.semis.map((t, i) => <Tie key={i} t={t} />)}</div>
        <div className="arg-round"><h4>Final</h4><Tie t={data.final} final /></div>
      </div>
    </div>
  );
}

export default function ArgentinosDemo() {
  const [tab, setTab] = useState('tabla');
  const [matches, setMatches] = useState(INITIAL_MATCHES);
  const [changed, setChanged] = useState([]);

  const onScore = (id, key, value) => setMatches((ms) => ms.map((m) => (m.id === id ? { ...m, [key]: value } : m)));
  const onFinish = (match) => {
    setMatches((ms) => ms.map((m) => (m.id === match.id ? { ...m, done: true } : m)));
    setChanged([match.home, match.away]);
  };
  const reset = () => { setMatches(INITIAL_MATCHES); setChanged([]); };
  const played = matches.filter((m) => m.fecha === 5 && m.done).length;

  return (
    <div className="demo-app arg-app">
      <div className="arg-bar">
        <span className="arg-brand">Futsal masculino</span>
        <DemoTabs
          id="arg"
          value={tab}
          onChange={setTab}
          tabs={[{ id: 'tabla', label: 'Posiciones' }, { id: 'fixture', label: `Fecha 5${played ? ` · ${played}/3` : ''}` }, { id: 'playoffs', label: 'Playoffs' }]}
        />
      </div>
      <div className="arg-body" role="tabpanel" id={`arg-panel-${tab}`} aria-labelledby={`arg-tab-${tab}`}>
        {tab === 'tabla' && <Table matches={matches} changed={changed} />}
        {tab === 'fixture' && <Fixture matches={matches} onScore={onScore} onFinish={onFinish} />}
        {tab === 'playoffs' && <Bracket />}
      </div>
      {(played > 0) && (
        <div className="arg-foot">
          <span>{played === 3 ? 'Fecha 5 completa.' : `${played} de 3 partidos cargados.`} {tab !== 'tabla' && <button type="button" className="demo-link" onClick={() => setTab('tabla')}>Ver la tabla</button>}</span>
          <button type="button" className="demo-link" onClick={reset}><FiRotateCcw aria-hidden="true" /> Reiniciar</button>
        </div>
      )}
    </div>
  );
}
