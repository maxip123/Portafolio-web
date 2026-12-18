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
   public/demos/ (.mp4 y su póster .jpg); los que no tienen demo muestran solo capturas. */
export const projects = [
  {
    id: 'argentinos',
    name: 'Argentinos del Norte',
    logo: argLogo,
    client: 'Club de futsal',
    clientLong: 'Club Atlético Argentinos del Norte · Liga AFA Tucumán',
    solves: 'Fixture, tabla, playoffs y finanzas del club',
    stackShort: 'React · Express · PostgreSQL',
    status: 'dev',
    demo: 'argentinos',
    demoLabel: 'Demo de Argentinos del Norte: el fixture, la tabla de posiciones, el sitio en el celular y el historial de torneos.',
    summary:
      'Reemplaza las planillas de Excel del club. La hinchada sigue partidos, tablas y llaves desde el celular; el cuerpo técnico y la tesorería cargan resultados, cuotas y gastos desde un panel con roles.',
    notes: [
      'La tabla de posiciones nunca se carga a mano: un trigger de Postgres la recalcula con cada partido finalizado.',
      'Seis roles con JWT (superadmin, administrador, tesorero, delegado, DT y visor).',
      'El límite de intentos de login vive en la base, así funciona igual en serverless.',
      'Docker multi-stage con healthcheck que prueba la conexión a la base, y CI de lint y build en GitHub Actions.',
    ],
    stack: ['React 19', 'Vite', 'Tailwind CSS 4', 'Zustand', 'React Router 7', 'Express 5', 'PostgreSQL', 'SQL con pg', 'Supabase', 'express-validator', 'JWT', 'Docker', 'GitHub Actions', 'Vercel'],
    liveUrl: null,
    shots: [
      { src: argTorneo, alt: 'Tabla de posiciones de Primera División con medallas y el club resaltado' },
      { src: argInicio, alt: 'Inicio público con el carrusel de próximos partidos' },
      { src: argHistorial, alt: 'Detalle de un torneo archivado en el historial' },
      { src: argInicioMobile, alt: 'Inicio en el celular', mobile: true },
      { src: argTorneoMobile, alt: 'Tabla de posiciones en el celular', mobile: true },
    ],
  },
  {
    id: 'traineros',
    name: 'TrainerOS',
    logo: trainerLogo,
    client: 'Entrenadores personales',
    clientLong: 'App web para entrenadores personales y sus alumnos',
    solves: 'Rutinas, registro de series y cobros',
    stackShort: 'React · TypeScript · Supabase',
    status: 'live',
    demo: 'traineros',
    demoLabel: 'Demo de TrainerOS: el entrenador arma el plan y pasa su link; el alumno se registra, entrena desde el celular y el entrenador ve su progreso.',
    summary:
      'El entrenador arma rutinas por día desde una biblioteca de más de 1.100 ejercicios y comparte un link. El alumno entra desde el navegador del celular y registra cada serie y cada peso, sin instalar nada.',
    notes: [
      'Todos los permisos viven en Postgres con Row Level Security; el frontend solo presenta.',
      'Unas 178 aserciones pgTAP corren en CI contra una base nueva y verifican que cada entrenador vea solo a sus alumnos.',
      'Detección de récords personales, deshacer serie y cierre automático de sesiones abandonadas.',
      'Landing prerenderizada para SEO, tests unitarios con Vitest y E2E con Playwright.',
    ],
    stack: ['React 19', 'TypeScript', 'Vite 8', 'TanStack Query', 'React Router 7', 'Tailwind CSS 4', 'dnd-kit', 'Supabase', 'PostgreSQL · RLS', 'Edge Functions', 'Vitest', 'Playwright', 'pgTAP', 'GitHub Actions', 'Vercel'],
    liveUrl: 'https://www.traineros.com.ar/',
    shots: [
      { src: trainerPanel, alt: 'Panel del entrenador con alumnos, próximas sesiones y actividad' },
      { src: trainerRutina, alt: 'Armado de rutina con superseries y bloques' },
      { src: trainerFinanzas, alt: 'Finanzas con entradas, salidas y saldo por mes' },
      { src: trainerFicha, alt: 'Ficha de un alumno con sus sesiones' },
      { src: trainerSesion, alt: 'Sesión del alumno en el celular', mobile: true },
      { src: trainerHoy, alt: 'Inicio del alumno en el celular', mobile: true },
    ],
  },
  {
    id: 'lomas',
    name: 'Lomas Fight',
    logo: lomasLogo,
    client: 'Gimnasio de artes marciales',
    clientLong: 'Lomas Fight · Lomas de Tafí y Tafí Viejo, Tucumán',
    solves: 'Cuotas, alumnos, horarios y caja',
    stackShort: 'React · Express · Prisma',
    status: 'live',
    demo: 'lomas',
    demoLabel: 'Demo de Lomas Fight: el panel del mes, los alumnos con la cuota pendiente, el registro de un pago, las clases y la grilla pública de horarios.',
    summary:
      'Sitio público para captar alumnos y panel de gestión para el dueño y los profesores. Reemplaza el control de cuotas en papel y WhatsApp, y mantiene los horarios de la web siempre al día.',
    notes: [
      '"Al día" no se guarda: se deriva del vencimiento, y cada cuota lo extiende 31 días dentro de una transacción.',
      'Dos roles: el dueño ve todo; cada profesor, solo a sus alumnos, también filtrado en el servidor.',
      'El token se revalida contra la base en cada request: un usuario desactivado pierde el acceso al instante.',
      'La landing y el panel leen la misma base. SEO con JSON-LD, sitemap y URLs estables por disciplina.',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'React Router 7', 'Express 5', 'Prisma', 'PostgreSQL', 'Supabase', 'JWT · bcrypt', 'Vercel'],
    liveUrl: 'https://www.lomasfight.com/',
    shots: [
      { src: lomasPanel, alt: 'Panel con indicadores del mes y gráfico de ingresos mensuales' },
      { src: lomasAlumnos, alt: 'Gestión de alumnos con filtros, estado y vencimiento' },
      { src: lomasCaja, alt: 'Gestión de caja con cuotas, entradas y gastos del mes' },
      { src: lomasClases, alt: 'Cronograma semanal de clases' },
      { src: lomasHorarios, alt: 'Grilla pública de horarios en el sitio' },
      { src: lomasProfesores, alt: 'Gestión de profesores y sus disciplinas' },
    ],
  },
  {
    id: 'gps',
    name: 'GPS Distribuciones',
    logo: null,
    client: 'Distribuidora',
    clientLong: 'Catálogo virtual para una distribuidora',
    solves: 'Catálogo de productos navegable',
    stackShort: 'React · Vite · Tailwind',
    status: 'live',
    demo: null,
    summary:
      'Catálogo virtual para explorar productos rápido desde cualquier dispositivo, con navegación por categorías y estilos propios.',
    notes: [],
    stack: ['React', 'Vite', 'Tailwind CSS'],
    liveUrl: 'https://www.catalogo-gpsdistribuciones.com/',
    shots: [
      { src: gps1, alt: 'Catálogo de GPS Distribuciones, captura 1' },
      { src: gps2, alt: 'Catálogo de GPS Distribuciones, captura 2' },
      { src: gps3, alt: 'Catálogo de GPS Distribuciones, captura 3' },
    ],
  },
];

export const statusLabel = {
  live: 'En producción',
  dev: 'En desarrollo',
};
