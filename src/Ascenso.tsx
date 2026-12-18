import { useEffect, useRef, type CSSProperties } from 'react'
import './Ascenso.css'

// 96 fotogramas: del segundo 0 al 4 del video, a 24 por segundo.
const TOTAL = 96
const ruta = (i: number) => `/ascenso/${String(i).padStart(3, '0')}.webp`

export default function Ascenso() {
  const seccion = useRef<HTMLElement>(null)
  const lienzo = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const sec = seccion.current
    const canvas = lienzo.current
    if (!sec || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cuadros: (ImageBitmap | HTMLImageElement | null)[] = Array(TOTAL).fill(null)
    let cargando = false
    let visible = false
    let raf = 0
    let objetivo = quieto ? 1 : 0
    let actual = objetivo
    // Qué parte del recorrido usa la portada para fundirse con el video
    let tramoEntrada = 0
    let zoom = quieto ? 1 : 0
    let pintado = -1
    const raiz = document.documentElement

    // En pantallas anchas el video cubre todo, como object-fit: cover.
    // En vertical, cubrir dejaría ver solo un pedazo del volcán: ahí el video
    // va como una franja ancha en la parte de arriba y el texto queda debajo.
    const cubrir = (img: ImageBitmap | HTMLImageElement, alfa: number) => {
      const cw = canvas.width
      const ch = canvas.height
      const vertical = cw / ch < 0.8
      const escala = vertical
        ? cw / (img.width * 0.62)
        : Math.max(cw / img.width, ch / img.height)
      const w = img.width * escala
      const h = img.height * escala
      const x = (cw - w) / 2
      // En vertical la franja empieza centrada (donde estaba el volcán de la
      // portada) y sube a medida que aparecen el título y las cifras
      const subir = Math.min(1, Math.max(0, (zoom - 0.02) / 0.18))
      const y = vertical ? (ch - h) / 2 + (ch * 0.12 - (ch - h) / 2) * subir : (ch - h) / 2
      ctx.globalAlpha = alfa
      ctx.drawImage(img, x, y, w, h)
      // El CSS usa estos bordes para fundir la franja con el fondo
      sec.style.setProperty('--img-arriba', vertical ? `${((y / ch) * 100).toFixed(2)}%` : '0%')
      sec.style.setProperty('--img-abajo', vertical ? `${(((y + h) / ch) * 100).toFixed(2)}%` : '100%')
    }

    // El fotograma más cercano ya cargado, por si el scroll va más rápido que la red
    const cercano = (i: number) => {
      for (let d = 0; d < TOTAL; d++) {
        if (cuadros[i - d]) return cuadros[i - d]
        if (cuadros[i + d]) return cuadros[i + d]
      }
      return null
    }

    const pintar = () => {
      const pos = zoom * (TOTAL - 1)
      if (Math.abs(pos - pintado) < 0.002) return
      const i = Math.floor(pos)
      const resto = pos - i
      const a = cercano(i)
      if (!a) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      cubrir(a, 1)
      // Mezcla con el siguiente para que no se note el salto entre fotogramas
      const b = cuadros[i + 1]
      if (b && resto > 0.01) cubrir(b, resto)
      ctx.globalAlpha = 1
      pintado = pos
    }

    const medir = () => {
      const r = sec.getBoundingClientRect()
      const recorrido = r.height - window.innerHeight
      objetivo = recorrido > 0 ? Math.min(1, Math.max(0, -r.top / recorrido)) : 1
      // La primera pantalla de scroll es el paso desde la portada
      tramoEntrada = recorrido > 0 ? Math.min(0.5, window.innerHeight / recorrido) : 0
    }

    const ajustar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
      pintado = -1
      pintar()
    }

    const cuadro = () => {
      medir()
      // Suavizado: el volcán sigue al scroll con un poco de inercia
      actual += (objetivo - actual) * 0.16
      if (Math.abs(objetivo - actual) < 0.0005) actual = objetivo
      const entrada = tramoEntrada ? Math.min(1, actual / tramoEntrada) : 1
      zoom = Math.max(0, (actual - tramoEntrada) / (1 - tramoEntrada))
      raiz.style.setProperty('--entrada', entrada.toFixed(4))
      raiz.toggleAttribute('data-portada-oculta', entrada > 0.995)
      sec.style.setProperty('--p', zoom.toFixed(4))
      pintar()
      raf = visible ? requestAnimationFrame(cuadro) : 0
    }

    const cargar = () => {
      if (cargando) return
      cargando = true
      // Primero el inicial y el final, luego el resto en orden
      const orden = [quieto ? TOTAL - 1 : 0, ...Array.from({ length: TOTAL }, (_, i) => i)]
      for (const i of new Set(orden)) {
        const img = new Image()
        img.decoding = 'async'
        img.src = ruta(i)
        img
          .decode()
          .then((): Promise<ImageBitmap | HTMLImageElement> | HTMLImageElement =>
            'createImageBitmap' in window ? createImageBitmap(img) : img,
          )
          .then((bmp) => {
            cuadros[i] = bmp
            pintado = -1
            pintar()
          })
          .catch(() => {})
      }
    }

    sec.style.setProperty('--p', String(zoom))

    // Empieza a bajar las imágenes un poco antes de llegar a la sección
    const previo = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          cargar()
          previo.disconnect()
        }
      },
      { rootMargin: '150% 0px' },
    )
    previo.observe(sec)

    // Solo se anima mientras la sección está en pantalla
    const enPantalla = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !quieto && !raf) raf = requestAnimationFrame(cuadro)
    })
    enPantalla.observe(sec)

    const tam = new ResizeObserver(ajustar)
    tam.observe(canvas)

    return () => {
      previo.disconnect()
      enPantalla.disconnect()
      tam.disconnect()
      cancelAnimationFrame(raf)
      raiz.style.removeProperty('--entrada')
      raiz.removeAttribute('data-portada-oculta')
      cuadros.forEach((c) => {
        if (c && 'close' in c) c.close()
      })
    }
  }, [])

  return (
    <section id="ascenso" ref={seccion} className="ascenso" aria-labelledby="ascenso-titulo">
      <div className="ascenso-escena">
        <canvas
          ref={lienzo}
          className="ascenso-lienzo"
          role="img"
          aria-label="Acercamiento al flanco nevado del Chimborazo"
        />
        <div className="ascenso-velo" aria-hidden="true" />
        <div className="ascenso-texto">
          <h2 id="ascenso-titulo" className="ascenso-titulo">
            Hacia la cumbre
          </h2>
          <dl className="ascenso-cifras">
            <div className="cifra" style={{ '--desde': 0.3 } as CSSProperties}>
              <dt>6.263 m</dt>
              <dd>sobre el nivel del mar</dd>
            </div>
            <div className="cifra" style={{ '--desde': 0.55 } as CSSProperties}>
              <dt>6.384 km</dt>
              <dd>desde el centro de la Tierra, más que el Everest</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
