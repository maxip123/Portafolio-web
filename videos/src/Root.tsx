import { Composition } from 'remotion'
import { FPS } from './kit'
import { Lomas, LOMAS_FRAMES } from './Lomas'
import { Argentinos, ARGENTINOS_FRAMES } from './Argentinos'

// Demos del portafolio: 16:9, sin sonido, hechas para repetirse en bucle.
export function Root() {
  return (
    <>
      <Composition id="Lomas" component={Lomas} width={1920} height={1080} fps={FPS} durationInFrames={LOMAS_FRAMES} />
      <Composition id="Argentinos" component={Argentinos} width={1920} height={1080} fps={FPS} durationInFrames={ARGENTINOS_FRAMES} />
    </>
  )
}
