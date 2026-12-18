import type { ReactNode } from 'react'
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'

// Piezas compartidas por las demos, en el mismo estilo que la demo de la landing de TrainerOS:
// capturas reales con datos de ejemplo, un puntero o un toque, zoom suave y un texto por paso.

export const FPS = 30
export const TRANSITION = 14

export interface Brand {
  bg: string
  ink: string
  muted: string
  accent: string
  frame: string
  frameBar: string
  titleFont: string
  bodyFont: string
  titleWeight: number
  titleSize: number
}

export interface Shot { src: string; w: number; h: number }

const ease = Easing.bezier(0.45, 0, 0.2, 1)
export const mix = (p: number, from: number, to: number) => from + (to - from) * p

/** 0 → 1 con easing entre dos frames de la escena. */
export function useRamp(from: number, to: number) {
  const frame = useCurrentFrame()
  return interpolate(frame, [from, to], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease })
}

/** 0 → 1 con un resorte sin rebote, desde `delay`. */
export function useEnter(delay = 0) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  return spring({ frame: frame - delay, fps, config: { damping: 200, stiffness: 120, mass: 0.9 } })
}

/** Cámara sobre la captura, en píxeles de la captura: zoom alrededor de (x, y) y desplazamiento vertical. */
export interface Camera { scale?: number; x?: number; y?: number; panY?: number }

/**
 * Una o varias capturas del mismo tamaño dibujadas a `width`, recortadas a `viewH`
 * píxeles de alto. Las siguientes aparecen con `mixes` (una por cambio).
 */
export function Screen({ shots, width, viewH, camera = {}, mixes = [], children }: {
  shots: Shot[]
  width: number
  viewH?: number
  camera?: Camera
  mixes?: number[]
  children?: ReactNode
}) {
  const base = shots[0]
  const scale = width / base.w
  const view = viewH ?? base.h
  const { scale: zoom = 1, x = base.w / 2, y = view / 2, panY = 0 } = camera
  return (
    <div style={{ position: 'relative', width, height: view * scale, overflow: 'hidden', background: '#fff' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: base.w, height: base.h, transformOrigin: '0 0', transform: `scale(${scale}) translateY(${-panY}px)` }}>
        <div style={{ position: 'absolute', inset: 0, transformOrigin: `${x}px ${y}px`, transform: `scale(${zoom})` }}>
          {shots.map((s, i) => (
            <Img
              key={s.src}
              src={staticFile(s.src)}
              style={{ position: 'absolute', left: 0, top: 0, width: s.w, height: s.h, opacity: i === 0 ? 1 : mixes[i - 1] ?? 0 }}
            />
          ))}
          {children}
        </div>
      </div>
    </div>
  )
}

/** Ventana de navegador simple: tres puntos y la dirección. */
export function Browser({ url, width, brand, children }: { url: string; width: number; brand: Brand; children: ReactNode }) {
  return (
    <div style={{ width: width + 8, padding: 4, borderRadius: 18, background: brand.frame, boxShadow: '0 40px 80px rgba(0, 0, 0, 0.3)' }}>
      <div style={{ position: 'relative', height: 46, display: 'flex', alignItems: 'center', gap: 9, padding: '0 16px' }}>
        {[0, 1, 2].map((i) => <span key={i} style={{ width: 12, height: 12, borderRadius: '50%', background: brand.frameBar }} />)}
        <span
          style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '6px 22px',
            borderRadius: 8,
            background: brand.frameBar,
            fontFamily: brand.bodyFont,
            fontSize: 17,
            color: '#fff',
            opacity: 0.85,
            whiteSpace: 'nowrap',
          }}
        >
          {url}
        </span>
      </div>
      <div style={{ borderRadius: '0 0 14px 14px', overflow: 'hidden' }}>{children}</div>
    </div>
  )
}

/** Cuerpo de celular alrededor de una captura móvil. */
export function Phone({ width, brand, children }: { width: number; brand: Brand; children: ReactNode }) {
  return (
    <div style={{ padding: 14, borderRadius: 64, background: brand.frame, boxShadow: '0 40px 80px rgba(0, 0, 0, 0.3)' }}>
      <div style={{ position: 'relative', width, borderRadius: 50, overflow: 'hidden' }}>
        {children}
        <span style={{ position: 'absolute', top: 14, left: '50%', width: width * 0.3, height: 30, transform: 'translateX(-50%)', borderRadius: 999, background: '#05070B' }} />
      </div>
    </div>
  )
}

/** El puntero va de un punto a otro, hace clic y se desvanece. Coordenadas de la captura. */
export function usePointer(from: { x: number; y: number }, to: { x: number; y: number }, arrive: [number, number], press: number) {
  const frame = useCurrentFrame()
  const move = useRamp(arrive[0], arrive[1])
  const opacity = interpolate(frame, [arrive[0], arrive[0] + 8, press + 24, press + 34], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  return { x: mix(move, from.x, to.x), y: mix(move, from.y, to.y), pressed: frame >= press && frame < press + 6, opacity }
}

export function Pointer({ x, y, pressed, opacity, size = 96 }: { x: number; y: number; pressed: boolean; opacity: number; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      style={{
        position: 'absolute',
        left: x - size / 6,
        top: y - size / 8,
        opacity,
        transform: `scale(${pressed ? 0.86 : 1})`,
        transformOrigin: `${size / 6}px ${size / 8}px`,
        filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.35))',
      }}
    >
      <path d="M4 3l15 7.5-6.2 1.8L9.6 19z" fill="#111" stroke="#fff" strokeWidth={1.4} strokeLinejoin="round" />
    </svg>
  )
}

/** Un toque de dedo en el celular: un anillo que crece y se apaga. Coordenadas de la captura. */
export function Tap({ x, y, at, size = 70 }: { x: number; y: number; at: number; size?: number }) {
  const frame = useCurrentFrame()
  const t = frame - at
  if (t < -10 || t > 18) return null
  const press = interpolate(t, [-10, 0], [0, 1], { extrapolateRight: 'clamp' })
  const ring = interpolate(t, [0, 18], [0, 1], { extrapolateLeft: 'clamp' })
  const d = t < 0 ? size : mix(ring, size, size * 2.2)
  return (
    <span
      style={{
        position: 'absolute',
        left: x - d / 2,
        top: y - d / 2,
        width: d,
        height: d,
        borderRadius: '50%',
        background: t < 0 ? `rgba(0, 0, 0, ${0.25 * press})` : 'transparent',
        border: t < 0 ? 'none' : `5px solid rgba(0, 0, 0, ${0.45 * (1 - ring)})`,
      }}
    />
  )
}

/** Cada paso: barras de progreso, número, título y una línea a la izquierda; la pantalla a la derecha. */
export function StepLayout({ brand, index, total, title, text, children }: {
  brand: Brand
  index: number
  total: number
  title: string
  text: string
  children: ReactNode
}) {
  const head = useEnter(4)
  const body = useEnter(12)
  const media = useEnter(6)
  return (
    <AbsoluteFill style={{ background: brand.bg, flexDirection: 'row', alignItems: 'center', padding: '0 80px', gap: 72 }}>
      <div style={{ width: 520, flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 40 }}>
          {Array.from({ length: total }, (_, i) => (
            <span key={i} style={{ width: 52, height: 6, background: i === index ? brand.accent : brand.muted, opacity: i === index ? 1 : i < index ? 0.6 : 0.25 }} />
          ))}
        </div>
        <div style={{ opacity: head, transform: `translateY(${mix(head, 30, 0)}px)` }}>
          <div style={{ fontFamily: brand.titleFont, fontWeight: brand.titleWeight, fontSize: 60, lineHeight: 1, color: brand.accent }}>{index + 1}</div>
          <h1
            style={{
              margin: '14px 0 0',
              fontFamily: brand.titleFont,
              fontWeight: brand.titleWeight,
              fontSize: brand.titleSize,
              lineHeight: 0.95,
              textTransform: 'uppercase',
              color: brand.ink,
            }}
          >
            {title}
          </h1>
        </div>
        <p style={{ margin: '28px 0 0', fontFamily: brand.bodyFont, fontSize: 32, lineHeight: 1.3, color: brand.muted, opacity: body, transform: `translateY(${mix(body, 20, 0)}px)` }}>
          {text}
        </p>
      </div>
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', opacity: Math.min(1, media * 1.4), transform: `translateY(${mix(media, 60, 0)}px)` }}>
        {children}
      </div>
    </AbsoluteFill>
  )
}

/** Duración total de una serie de pasos con transiciones entre ellos. */
export const totalFrames = (durations: number[]) => durations.reduce((a, b) => a + b, 0) - TRANSITION * (durations.length - 1)
