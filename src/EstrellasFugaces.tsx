import { useState, type CSSProperties } from 'react'

const CANTIDAD = 9
const BARRIDO_SEGUNDOS = 1.6 // mismo tiempo que tarda la noche en cruzar la pantalla

type Estrella = {
  x: number
  y: number
  largo: number
  distancia: number
  angulo: number
  duracion: number
  retraso: number
}

function crearEstrellas(): Estrella[] {
  return Array.from({ length: CANTIDAD }, () => {
    const x = Math.random() * 80
    return {
      x,
      y: 2 + Math.random() * 38,
      largo: 70 + Math.random() * 90,
      distancia: 18 + Math.random() * 18,
      angulo: 18 + Math.random() * 16,
      duracion: 0.9 + Math.random() * 0.6,
      // Cada estrella aparece cuando la noche ya llegó a su posición
      retraso: (x / 100) * BARRIDO_SEGUNDOS + Math.random() * 0.7,
    }
  })
}

/** Una ráfaga de estrellas fugaces. Se vuelve a montar (con otra key) cada vez que llega la noche. */
export default function EstrellasFugaces() {
  const [estrellas] = useState(crearEstrellas)

  return (
    <div className="fugaces" aria-hidden="true">
      {estrellas.map((e, i) => (
        <span
          key={i}
          className="fugaz"
          style={
            {
              '--x': `${e.x}%`,
              '--y': `${e.y}%`,
              '--largo': `${e.largo}px`,
              '--distancia': `${e.distancia}vw`,
              '--angulo': `${e.angulo}deg`,
              '--duracion': `${e.duracion}s`,
              '--retraso': `${e.retraso}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
