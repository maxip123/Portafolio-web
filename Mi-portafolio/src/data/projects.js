import trainerPanel from '../assets/projects/traineros/panel.webp';
import trainerRutina from '../assets/projects/traineros/armar-rutina.webp';
import trainerFinanzas from '../assets/projects/traineros/finanzas.webp';
import trainerFicha from '../assets/projects/traineros/ficha.webp';
import trainerSesion from '../assets/projects/traineros/sesion.webp';
import trainerHoy from '../assets/projects/traineros/hoy.webp';
import trainerLogo from '../assets/projects/traineros/logo.png';

import argInicio from '../assets/projects/argentinos/inicio.png';
import argTorneo from '../assets/projects/argentinos/torneo.png';
import argHistorial from '../assets/projects/argentinos/historial-detalle.png';
import argInicioMobile from '../assets/projects/argentinos/inicio-mobile.png';
import argTorneoMobile from '../assets/projects/argentinos/torneo-mobile.png';
import argLogo from '../assets/projects/argentinos/logo.png';

/* Capturas de la versión actual de Lomas Fight con datos de ejemplo (no hay datos reales de alumnos). */
import lomasPanel from '../assets/projects/lomas/panel.webp';
import lomasAlumnos from '../assets/projects/lomas/alumnos.webp';
import lomasCaja from '../assets/projects/lomas/caja.webp';
import lomasClases from '../assets/projects/lomas/clases.webp';
import lomasProfesores from '../assets/projects/lomas/profesores.webp';
import lomasHorarios from '../assets/projects/lomas/horarios.webp';
import lomasLogo from '../assets/projects/lomas/logo.webp';

import gps1 from '../assets/projects/gps/shot-1.jpeg';
import gps2 from '../assets/projects/gps/shot-2.jpeg';
import gps3 from '../assets/projects/gps/shot-3.jpeg';

/* Cada proyecto es una fila del registro. `demo` es el nombre del video en
   public/demos/ (.mp4 y su póster .jpg); los que no tienen demo muestran solo capturas.
   Los textos que se traducen van como { es, en }; useT().tr elige el del idioma actual. */
export const projects = [
  {
    id: 'argentinos',
    name: 'Argentinos del Norte',
    logo: argLogo,
    client: { es: 'Club de futsal', en: 'Futsal club' },
    clientLong: { es: 'Club Atlético Argentinos del Norte · Liga AFA Tucumán', en: 'Club Atlético Argentinos del Norte · AFA Futsal League, Tucumán' },
    solves: { es: 'Fixture, tabla, playoffs y finanzas del club', en: 'Fixtures, standings, playoffs and club finances' },
    stackShort: 'React · Express · PostgreSQL',
    status: 'dev',
    demo: 'argentinos',
    demoLabel: {
      es: 'Demo de Argentinos del Norte: el fixture, la tabla de posiciones, el sitio en el celular y el historial de torneos.',
      en: 'Argentinos del Norte demo: the fixtures, the standings table, the site on a phone and the tournament history.',
    },
    summary: {
      es: 'Reemplaza las planillas de Excel del club. La hinchada sigue partidos, tablas y llaves desde el celular; el cuerpo técnico y la tesorería cargan resultados, cuotas y gastos desde un panel con roles.',
      en: "Replaces the club's Excel spreadsheets. Fans follow matches, standings and brackets on their phones; coaches and the treasurer record results, dues and expenses from a role-based admin panel.",
    },
    notes: [
      { es: 'La tabla de posiciones nunca se carga a mano: un trigger de Postgres la recalcula con cada partido finalizado.', en: 'Standings are never entered by hand: a Postgres trigger recalculates them every time a match is finished.' },
      { es: 'Seis roles con JWT (superadmin, administrador, tesorero, delegado, DT y visor).', en: 'Six roles with JWT (superadmin, administrator, treasurer, delegate, coach and viewer).' },
      { es: 'El límite de intentos de login vive en la base, así funciona igual en serverless.', en: 'The login attempt limit lives in the database, so it works the same on serverless.' },
      { es: 'Docker multi-stage con healthcheck que prueba la conexión a la base, y CI de lint y build en GitHub Actions.', en: 'Multi-stage Docker build with a healthcheck that tests the database connection, plus lint and build CI on GitHub Actions.' },
    ],
    stack: ['React 19', 'Vite', 'Tailwind CSS 4', 'Zustand', 'React Router 7', 'Express 5', 'PostgreSQL', 'SQL (pg)', 'Supabase', 'express-validator', 'JWT', 'Docker', 'GitHub Actions', 'Vercel'],
    liveUrl: null,
    shots: [
      { src: argTorneo, alt: { es: 'Tabla de posiciones de Primera División con medallas y el club resaltado', en: 'First Division standings with medals and the club highlighted' } },
      { src: argInicio, alt: { es: 'Inicio público con el carrusel de próximos partidos', en: 'Public home page with the upcoming matches carousel' } },
      { src: argHistorial, alt: { es: 'Detalle de un torneo archivado en el historial', en: 'An archived tournament in the history' } },
      { src: argInicioMobile, alt: { es: 'Inicio en el celular', en: 'Home page on a phone' }, mobile: true },
      { src: argTorneoMobile, alt: { es: 'Tabla de posiciones en el celular', en: 'Standings on a phone' }, mobile: true },
    ],
  },
  {
    id: 'traineros',
    name: 'TrainerOS',
    logo: trainerLogo,
    client: { es: 'Entrenadores personales', en: 'Personal trainers' },
    clientLong: { es: 'App web para entrenadores personales y sus alumnos', en: 'Web app for personal trainers and their clients' },
    solves: { es: 'Rutinas, registro de series y cobros', en: 'Routines, set logging and payments' },
    stackShort: 'React · TypeScript · Supabase',
    status: 'live',
    demo: 'traineros',
    demoLabel: {
      es: 'Demo de TrainerOS: el entrenador arma el plan y pasa su link; el alumno se registra, entrena desde el celular y el entrenador ve su progreso.',
      en: 'TrainerOS demo: the trainer builds the plan and shares a link; the client signs up, trains from a phone and the trainer sees the progress.',
    },
    summary: {
      es: 'El entrenador arma rutinas por día desde una biblioteca de más de 1.100 ejercicios y comparte un link. El alumno entra desde el navegador del celular y registra cada serie y cada peso, sin instalar nada.',
      en: 'Trainers build daily routines from a library of over 1,100 exercises and share a link. Clients open it in their phone browser and log every set and weight, with nothing to install.',
    },
    notes: [
      { es: 'Todos los permisos viven en Postgres con Row Level Security; el frontend solo presenta.', en: 'Every permission lives in Postgres with Row Level Security; the frontend only presents.' },
      { es: 'Unas 178 aserciones pgTAP corren en CI contra una base nueva y verifican que cada entrenador vea solo a sus alumnos.', en: 'About 178 pgTAP assertions run in CI against a fresh database and check that each trainer only sees their own clients.' },
      { es: 'Detección de récords personales, deshacer serie y cierre automático de sesiones abandonadas.', en: 'Personal record detection, set undo and automatic closing of abandoned sessions.' },
      { es: 'Landing prerenderizada para SEO, tests unitarios con Vitest y E2E con Playwright.', en: 'Prerendered landing page for SEO, unit tests with Vitest and end-to-end tests with Playwright.' },
    ],
    stack: ['React 19', 'TypeScript', 'Vite 8', 'TanStack Query', 'React Router 7', 'Tailwind CSS 4', 'dnd-kit', 'Supabase', 'PostgreSQL · RLS', 'Edge Functions', 'Vitest', 'Playwright', 'pgTAP', 'GitHub Actions', 'Vercel'],
    liveUrl: 'https://www.traineros.com.ar/',
    shots: [
      { src: trainerPanel, alt: { es: 'Panel del entrenador con alumnos, próximas sesiones y actividad', en: "Trainer's dashboard with clients, upcoming sessions and activity" } },
      { src: trainerRutina, alt: { es: 'Armado de rutina con superseries y bloques', en: 'Routine builder with supersets and blocks' } },
      { src: trainerFinanzas, alt: { es: 'Finanzas con entradas, salidas y saldo por mes', en: 'Finances with income, expenses and monthly balance' } },
      { src: trainerFicha, alt: { es: 'Ficha de un alumno con sus sesiones', en: "A client's profile with their sessions" } },
      { src: trainerSesion, alt: { es: 'Sesión del alumno en el celular', en: "Client's workout session on a phone" }, mobile: true },
      { src: trainerHoy, alt: { es: 'Inicio del alumno en el celular', en: "Client's home screen on a phone" }, mobile: true },
    ],
  },
  {
    id: 'lomas',
    name: 'Lomas Fight',
    logo: lomasLogo,
    client: { es: 'Gimnasio de artes marciales', en: 'Martial arts gym' },
    clientLong: 'Lomas Fight · Lomas de Tafí y Tafí Viejo, Tucumán',
    solves: { es: 'Cuotas, alumnos, horarios y caja', en: 'Dues, students, schedules and cash' },
    stackShort: 'React · Express · Prisma',
    status: 'live',
    demo: 'lomas',
    demoLabel: {
      es: 'Demo de Lomas Fight: el panel del mes, los alumnos con la cuota pendiente, el registro de un pago, las clases y la grilla pública de horarios.',
      en: 'Lomas Fight demo: the monthly dashboard, students with overdue dues, recording a payment, the classes and the public schedule.',
    },
    summary: {
      es: 'Sitio público para captar alumnos y panel de gestión para el dueño y los profesores. Reemplaza el control de cuotas en papel y WhatsApp, y mantiene los horarios de la web siempre al día.',
      en: 'A public site to attract students and an admin panel for the owner and the instructors. It replaces tracking dues on paper and WhatsApp, and keeps the website schedule always up to date.',
    },
    notes: [
      { es: '"Al día" no se guarda: se deriva del vencimiento, y cada cuota lo extiende 31 días dentro de una transacción.', en: '"Paid up" is not stored: it is derived from the due date, and each payment extends it by 31 days inside a transaction.' },
      { es: 'Dos roles: el dueño ve todo; cada profesor, solo a sus alumnos, también filtrado en el servidor.', en: 'Two roles: the owner sees everything; each instructor only sees their own students, also filtered on the server.' },
      { es: 'El token se revalida contra la base en cada request: un usuario desactivado pierde el acceso al instante.', en: 'The token is checked against the database on every request: a deactivated user loses access instantly.' },
      { es: 'La landing y el panel leen la misma base. SEO con JSON-LD, sitemap y URLs estables por disciplina.', en: 'The landing page and the panel read the same database. SEO with JSON-LD, a sitemap and stable URLs per discipline.' },
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'React Router 7', 'Express 5', 'Prisma', 'PostgreSQL', 'Supabase', 'JWT · bcrypt', 'Vercel'],
    liveUrl: 'https://www.lomasfight.com/',
    shots: [
      { src: lomasPanel, alt: { es: 'Panel con indicadores del mes y gráfico de ingresos mensuales', en: "Dashboard with the month's figures and a monthly income chart" } },
      { src: lomasAlumnos, alt: { es: 'Gestión de alumnos con filtros, estado y vencimiento', en: 'Student management with filters, status and due date' } },
      { src: lomasCaja, alt: { es: 'Gestión de caja con cuotas, entradas y gastos del mes', en: "Cash management with the month's dues, income and expenses" } },
      { src: lomasClases, alt: { es: 'Cronograma semanal de clases', en: 'Weekly class schedule' } },
      { src: lomasHorarios, alt: { es: 'Grilla pública de horarios en el sitio', en: 'Public class schedule on the website' } },
      { src: lomasProfesores, alt: { es: 'Gestión de profesores y sus disciplinas', en: 'Instructor management with their disciplines' } },
    ],
  },
  {
    id: 'gps',
    name: 'GPS Distribuciones',
    logo: null,
    client: { es: 'Distribuidora', en: 'Distributor' },
    clientLong: { es: 'Catálogo virtual para una distribuidora', en: 'Online catalog for a distributor' },
    solves: { es: 'Catálogo de productos navegable', en: 'Browsable product catalog' },
    stackShort: 'React · Vite · Tailwind',
    status: 'live',
    demo: null,
    summary: {
      es: 'Catálogo virtual para explorar productos rápido desde cualquier dispositivo, con navegación por categorías y estilos propios.',
      en: 'An online catalog to browse products quickly on any device, with category navigation and custom styling.',
    },
    notes: [],
    stack: ['React', 'Vite', 'Tailwind CSS'],
    liveUrl: 'https://www.catalogo-gpsdistribuciones.com/',
    shots: [
      { src: gps1, alt: { es: 'Catálogo de GPS Distribuciones, captura 1', en: 'GPS Distribuciones catalog, screenshot 1' } },
      { src: gps2, alt: { es: 'Catálogo de GPS Distribuciones, captura 2', en: 'GPS Distribuciones catalog, screenshot 2' } },
      { src: gps3, alt: { es: 'Catálogo de GPS Distribuciones, captura 3', en: 'GPS Distribuciones catalog, screenshot 3' } },
    ],
  },
];
