import { useEffect, useRef, useState } from 'react'
import { MoonIcon, SunIcon } from '@phosphor-icons/react'
import fondoDia from './assets/fondo-dia.webp'
import fondoNoche from './assets/fondo-noche.webp'
import volcan from './assets/volcan.webp'
import EstrellasFugaces from './EstrellasFugaces'
import Ascenso from './Ascenso'
import Historia from './Historia'
import './App.css'

type Modo = 'dia' | 'noche'

function modoInicial(): Modo {
  const guardado = localStorage.getItem('modo')
  const modo: Modo =
    guardado === 'dia' || guardado === 'noche'
      ? guardado
      : window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'noche'
        : 'dia'
  // Se aplica antes del primer pintado para que la página no haga el barrido al cargar
  document.documentElement.dataset.modo = modo
  return modo
}

function App() {
  const [modo, setModo] = useState<Modo>(modoInicial)
  // Cada vez que llega la noche sube este número y se lanza una ráfaga nueva de estrellas
  const [rafaga, setRafaga] = useState(0)
  // La barra completa solo aparece cuando la persona ya bajó un poco
  const [barraVisible, setBarraVisible] = useState(false)
  const centinela = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.documentElement.dataset.modo = modo
    localStorage.setItem('modo', modo)
  }, [modo])

  useEffect(() => {
    const el = centinela.current
    if (!el) return
    const observador = new IntersectionObserver(([entrada]) =>
      setBarraVisible(!entrada.isIntersecting),
    )
    observador.observe(el)
    return () => observador.disconnect()
  }, [])

  const esNoche = modo === 'noche'

  function cambiarModo() {
    if (esNoche) {
      setModo('dia')
    } else {
      setModo('noche')
      setRafaga((n) => n + 1)
    }
  }

  return (
    <>
      <nav className="barra" data-visible={barraVisible}>
        <a href="#" className="marca" tabIndex={barraVisible ? 0 : -1}>
          Chimborazo
        </a>
        <ul className="enlaces">
          <li><a href="#historia" tabIndex={barraVisible ? 0 : -1}>Historia</a></li>
          <li><a href="#naturaleza" tabIndex={barraVisible ? 0 : -1}>Naturaleza</a></li>
          <li><a href="#visita" tabIndex={barraVisible ? 0 : -1}>Visita</a></li>
        </ul>
        <button
          type="button"
          className="interruptor"
          onClick={cambiarModo}
          aria-label={esNoche ? 'Cambiar a modo día' : 'Cambiar a modo noche'}
        >
          {esNoche ? (
            <SunIcon size={16} weight="bold" aria-hidden="true" />
          ) : (
            <MoonIcon size={16} weight="bold" aria-hidden="true" />
          )}
          {esNoche ? 'Día' : 'Noche'}
        </button>
      </nav>

      {/* La portada queda fija y se funde con el acercamiento al volcán que va debajo */}
      <div className="inicio">
      {/* Cuando esta franja sale de la pantalla, aparece la barra */}
      <div ref={centinela} className="centinela" aria-hidden="true" />

      <header className="portada">

        {/* El día siempre está debajo; la noche entra encima con un barrido de izquierda a derecha */}
        <img src={fondoDia} alt="" className="capa fondo" fetchPriority="high" />
        <img src={fondoNoche} alt="" className="capa fondo noche" />
        <div className="sombra-cielo" aria-hidden="true" />
        {rafaga > 0 && <EstrellasFugaces key={rafaga} />}

        {/* El título va detrás del volcán: la montaña tapa parte de las letras y les hace sombra */}
        <h1 className="titulo-gigante">Chimborazo</h1>

        <img
          src={volcan}
          alt="El volcán Chimborazo cubierto de nieve"
          className="capa volcan"
          fetchPriority="high"
        />
        <img src={volcan} alt="" className="capa volcan noche" />
        <div className="velo" aria-hidden="true" />

        <div className="contenido">
          <p className="antetitulo">Ecuador · Cordillera de los Andes</p>
          <p className="subtitulo">El punto más cercano al sol</p>
          <p className="bajada">
            Por la forma de la Tierra, su cumbre está más lejos del centro del
            planeta que la del Everest. Un volcán, un páramo y una historia que
            empieza mucho antes de los mapas.
          </p>
          <div className="acciones">
            <a href="#ascenso" className="boton primario">
              Explorar el volcán
            </a>
            <a href="#visita" className="boton secundario">
              Planifica tu visita
            </a>
          </div>
        </div>
      </header>

      <Ascenso />
      </div>

      <main>
        <Historia />
      </main>
    </>
  )
}

export default App
