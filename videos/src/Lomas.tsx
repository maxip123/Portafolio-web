import { linearTiming, TransitionSeries } from '@remotion/transitions'
import { fade } from '@remotion/transitions/fade'
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion'
import { loadFont as loadTeko } from '@remotion/google-fonts/Teko'
import { loadFont as loadInter } from '@remotion/google-fonts/Inter'
import { Brand, Browser, mix, Pointer, Screen, Shot, StepLayout, totalFrames, TRANSITION, useEnter, usePointer, useRamp } from './kit'

// Lomas Fight: capturas de la versión actual con una API simulada y datos inventados.
const brand: Brand = {
  bg: '#0A0A0A',
  ink: '#FFFFFF',
  muted: '#9CA3AF',
  accent: '#D62828',
  frame: '#1C1C1E',
  frameBar: '#2C2C30',
  titleFont: loadTeko('normal', { weights: ['600'], subsets: ['latin', 'latin-ext'] }).fontFamily,
  bodyFont: loadInter('normal', { weights: ['400', '600'], subsets: ['latin', 'latin-ext'] }).fontFamily,
  titleWeight: 600,
  titleSize: 110,
}

const desk = (name: string): Shot => ({ src: `lomas/${name}.png`, w: 2880, h: 1800 })
const W = 1160
const URL = 'lomasfight.com/admin'
const TOTAL = 5

const DURATIONS = [170, 200, 210, 160, 170, 110]
export const LOMAS_FRAMES = totalFrames(DURATIONS)

const timing = linearTiming({ durationInFrames: TRANSITION })

export function Lomas() {
  const scenes = [Panel, Pendientes, Cobro, Clases, Web, Cierre]
  return (
    <AbsoluteFill style={{ background: brand.bg }}>
      <TransitionSeries>
        {scenes.flatMap((Scene, i) => [
          ...(i > 0 ? [<TransitionSeries.Transition key={`t${i}`} presentation={fade()} timing={timing} />] : []),
          <TransitionSeries.Sequence key={`s${i}`} durationInFrames={DURATIONS[i]}>
            <Scene />
          </TransitionSeries.Sequence>,
        ])}
      </TransitionSeries>
    </AbsoluteFill>
  )
}

// 1. El panel: indicadores del mes y pagos pendientes
function Panel() {
  const zoom = useRamp(40, 150)
  return (
    <StepLayout brand={brand} index={0} total={TOTAL} title="El mes de un vistazo" text="Alumnos activos, ingresos, gastos y cuotas pendientes en el panel.">
      <Browser url={URL} brand={brand} width={W}>
        <Screen shots={[desk('panel')]} width={W} camera={{ scale: mix(zoom, 1, 1.3), x: 1640, y: 420 }} />
      </Browser>
    </StepLayout>
  )
}

// 2. Alumnos: un clic en "Mostrar pendientes" filtra a quienes deben la cuota
const PENDIENTES = { x: 2326, y: 428 }

function Pendientes() {
  const pointer = usePointer({ x: 1600, y: 1300 }, PENDIENTES, [30, 72], 76)
  const change = useRamp(80, 92)
  const zoom = useRamp(104, 190)
  return (
    <StepLayout brand={brand} index={1} total={TOTAL} title="Quién debe la cuota" text="El estado se calcula solo a partir del vencimiento de cada pago.">
      <Browser url={`${URL}/alumnos`} brand={brand} width={W}>
        <Screen shots={[desk('alumnos'), desk('alumnos-pendientes')]} width={W} mixes={[change]} camera={{ scale: mix(zoom, 1, 1.35), x: 1700, y: 640 }}>
          <Pointer {...pointer} />
        </Screen>
      </Browser>
    </StepLayout>
  )
}

// 3. Caja: registrar la cuota desde el formulario
const REGISTRAR = { x: 2541, y: 268 }
const INGRESO = { x: 1662, y: 1386 }

function Cobro() {
  const frame = useCurrentFrame()
  const first = usePointer({ x: 1800, y: 1200 }, REGISTRAR, [26, 64], 68)
  const second = usePointer({ x: 2200, y: 1100 }, INGRESO, [130, 168], 174)
  const change = useRamp(72, 86)
  const zoom = useRamp(92, 160)
  const pointer = frame < 120 ? first : second
  return (
    <StepLayout brand={brand} index={2} total={TOTAL} title="Cobrar en dos clics" text="Elegís al alumno; la disciplina y el monto se completan solos.">
      <Browser url={`${URL}/pagos`} brand={brand} width={W}>
        <Screen shots={[desk('caja'), desk('pago-modal')]} width={W} mixes={[change]} camera={{ scale: mix(zoom, 1, 1.35), x: 1425, y: 860 }}>
          <Pointer {...pointer} />
        </Screen>
      </Browser>
    </StepLayout>
  )
}

// 4. El cronograma semanal de clases
function Clases() {
  const zoom = useRamp(20, 150)
  return (
    <StepLayout brand={brand} index={3} total={TOTAL} title="Las clases de la semana" text="Disciplina, horario y profesor de cada clase, en una grilla.">
      <Browser url={`${URL}/clases`} brand={brand} width={W}>
        <Screen shots={[desk('clases')]} width={W} camera={{ scale: mix(zoom, 1, 1.2), x: 1650, y: 1150 }} />
      </Browser>
    </StepLayout>
  )
}

// 5. La web pública lee la misma base: los horarios siempre coinciden
function Web() {
  const zoom = useRamp(20, 150)
  return (
    <StepLayout brand={brand} index={4} total={TOTAL} title="La web se actualiza sola" text="El sitio muestra los mismos horarios que carga el panel.">
      <Browser url="lomasfight.com/#horarios" brand={brand} width={W}>
        <Screen shots={[{ src: 'lomas/horarios.png', w: 2850, h: 1672 }]} width={W} camera={{ scale: mix(zoom, 1, 1.2), x: 1425, y: 900 }} />
      </Browser>
    </StepLayout>
  )
}

function Cierre() {
  const logo = useEnter(4)
  const line = useEnter(16)
  const domain = useEnter(26)
  return (
    <AbsoluteFill style={{ background: brand.bg, alignItems: 'center', justifyContent: 'center', gap: 40, color: '#fff' }}>
      <Img src={staticFile('lomas/logo.webp')} style={{ width: 560, opacity: logo, transform: `translateY(${mix(logo, 30, 0)}px)` }} />
      <div style={{ fontFamily: brand.titleFont, fontWeight: 600, fontSize: 84, lineHeight: 1, textTransform: 'uppercase', opacity: line, transform: `translateY(${mix(line, 24, 0)}px)` }}>
        Gestión del gimnasio y sitio web
      </div>
      <div style={{ padding: '8px 28px', background: brand.accent, fontFamily: brand.bodyFont, fontWeight: 600, fontSize: 44, clipPath: `inset(0 ${100 - domain * 100}% 0 0)` }}>
        lomasfight.com
      </div>
    </AbsoluteFill>
  )
}
