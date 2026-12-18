import { linearTiming, TransitionSeries } from '@remotion/transitions'
import { fade } from '@remotion/transitions/fade'
import { AbsoluteFill, Img, staticFile } from 'remotion'
import { loadFont as loadAnton } from '@remotion/google-fonts/Anton'
import { loadFont as loadInter } from '@remotion/google-fonts/Inter'
import { Brand, Browser, mix, Phone, Pointer, Screen, Shot, StepLayout, Tap, totalFrames, TRANSITION, useEnter, usePointer, useRamp } from './kit'

// Argentinos del Norte: capturas del sitio con los datos de demostración del seed del proyecto.
const brand: Brand = {
  bg: '#F5F2FC',
  ink: '#151F89',
  muted: '#454652',
  accent: '#E31B23',
  frame: '#0E1666',
  frameBar: '#303A9F',
  titleFont: loadAnton('normal', { weights: ['400'], subsets: ['latin', 'latin-ext'] }).fontFamily,
  bodyFont: loadInter('normal', { weights: ['400', '600'], subsets: ['latin', 'latin-ext'] }).fontFamily,
  titleWeight: 400,
  titleSize: 96,
}

const shot = (name: string, w: number, h: number): Shot => ({ src: `argentinos/${name}.png`, w, h })
const W = 1160
const VIEW = 900 // alto visible de las capturas de escritorio, en píxeles de la captura
const TOTAL = 4

const DURATIONS = [190, 170, 190, 200, 110]
export const ARGENTINOS_FRAMES = totalFrames(DURATIONS)

const timing = linearTiming({ durationInFrames: TRANSITION })

export function Argentinos() {
  const scenes = [Fixture, Tabla, Celular, Historial, Cierre]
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

// 1. El inicio público baja hasta los próximos partidos
function Fixture() {
  const pan = useRamp(40, 110)
  const zoom = useRamp(110, 180)
  return (
    <StepLayout brand={brand} index={0} total={TOTAL} title="El fixture de toda la liga" text="La hinchada ve los próximos partidos, con sede, división y horario.">
      <Browser url="argentinosdelnorte · inicio" brand={brand} width={W}>
        <Screen shots={[shot('inicio', 1440, 1225)]} width={W} viewH={VIEW} camera={{ panY: mix(pan, 0, 325), scale: mix(zoom, 1, 1.12), x: 720, y: 1000 }} />
      </Browser>
    </StepLayout>
  )
}

// 2. La tabla de posiciones, recalculada por la base con cada partido
function Tabla() {
  const zoom = useRamp(20, 150)
  return (
    <StepLayout brand={brand} index={1} total={TOTAL} title="Una tabla que se calcula sola" text="Un trigger de Postgres la recalcula con cada partido finalizado.">
      <Browser url="argentinosdelnorte · masculino" brand={brand} width={W}>
        <Screen shots={[shot('torneo', 1440, 1100)]} width={W} viewH={VIEW} camera={{ scale: mix(zoom, 1, 1.18), x: 720, y: 560 }} />
      </Browser>
    </StepLayout>
  )
}

// 3. El mismo sitio en el celular: del inicio a la tabla
function Celular() {
  const change = useRamp(84, 98)
  return (
    <StepLayout brand={brand} index={2} total={TOTAL} title="Pensado para el celular" text="Partidos, tablas y goleadores desde la tribuna, sin instalar nada.">
      <Phone width={400} brand={brand}>
        <Screen shots={[shot('inicio-mobile', 780, 1688), shot('torneo-mobile', 780, 1688)]} width={400} mixes={[change]}>
          <Tap x={585} y={398} at={74} />
        </Screen>
      </Phone>
    </StepLayout>
  )
}

// 4. Historial: cada torneo terminado queda archivado con su tabla
const VER_TORNEO = { x: 308, y: 647 }

function Historial() {
  const pointer = usePointer({ x: 900, y: 900 }, VER_TORNEO, [30, 70], 74)
  const change = useRamp(78, 92)
  const zoom = useRamp(104, 190)
  return (
    <StepLayout brand={brand} index={3} total={TOTAL} title="Historial de cada torneo" text="Al cerrar un torneo se archiva con su campeón, su tabla y sus goles.">
      <Browser url="argentinosdelnorte · historial" brand={brand} width={W}>
        <Screen shots={[shot('historial', 1440, 1000), shot('historial-detalle', 1440, 1000)]} width={W} viewH={VIEW} mixes={[change]} camera={{ scale: mix(zoom, 1, 1.3), x: 720, y: 430 }}>
          <Pointer {...pointer} size={48} />
        </Screen>
      </Browser>
    </StepLayout>
  )
}

function Cierre() {
  const logo = useEnter(4)
  const line = useEnter(16)
  const tag = useEnter(26)
  return (
    <AbsoluteFill style={{ background: brand.ink, alignItems: 'center', justifyContent: 'center', gap: 36, color: '#fff' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 36, opacity: logo, transform: `translateY(${mix(logo, 30, 0)}px)` }}>
        <Img src={staticFile('argentinos/escudo.png')} style={{ width: 170 }} />
        <span style={{ fontFamily: brand.titleFont, fontSize: 130, lineHeight: 1, textTransform: 'uppercase' }}>Argentinos del Norte</span>
      </div>
      <div style={{ fontFamily: brand.titleFont, fontSize: 64, textTransform: 'uppercase', letterSpacing: '0.03em', opacity: line, transform: `translateY(${mix(line, 24, 0)}px)` }}>
        Futsal AFA Tucumán
      </div>
      <div style={{ padding: '8px 28px', background: '#fff', color: brand.ink, fontFamily: brand.bodyFont, fontWeight: 600, fontSize: 40, clipPath: `inset(0 ${100 - tag * 100}% 0 0)` }}>
        Fixture, tablas, playoffs y finanzas del club
      </div>
    </AbsoluteFill>
  )
}
