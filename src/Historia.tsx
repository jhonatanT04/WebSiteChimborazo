import './Historia.css'

type Hito = {
  cuando: string
  titulo: string
  texto: string
}

const hitos: Hito[] = [
  {
    cuando: 'Antes de 1500',
    titulo: 'El Taita Chimborazo',
    texto:
      'Para el pueblo puruhá, el volcán es el Taita, el padre, y el Tungurahua es la Mama. Las comunidades de sus faldas todavía le dejan ofrendas.',
  },
  {
    cuando: '1738',
    titulo: 'Una plomada al pie del volcán',
    texto:
      'Pierre Bouguer, de la Misión Geodésica Francesa, notó que la masa del Chimborazo desviaba la plomada. Fue de las primeras pruebas de la atracción de una montaña.',
  },
  {
    cuando: '1802',
    titulo: 'Humboldt casi llega',
    texto:
      'Alexander von Humboldt, Aimé Bonpland y Carlos Montúfar subieron hasta unos 5.875 m. Ninguna persona había llegado tan alto hasta entonces.',
  },
  {
    cuando: '1822',
    titulo: 'Mi delirio sobre el Chimborazo',
    texto:
      'Un texto atribuido a Simón Bolívar convierte la subida al volcán en un sueño sobre el tiempo y la libertad.',
  },
  {
    cuando: '1880',
    titulo: 'La primera ascensión',
    texto:
      'El 4 de enero, el inglés Edward Whymper y los primos italianos Jean-Antoine y Louis Carrel llegaron por primera vez a la cumbre.',
  },
  {
    cuando: '2016',
    titulo: 'La medida exacta',
    texto:
      'Una expedición franco-ecuatoriana midió la cumbre con GPS: 6.263,47 m sobre el mar y 6.384,4 km desde el centro de la Tierra.',
  },
]

export default function Historia() {
  return (
    <section id="historia" className="historia" aria-labelledby="historia-titulo">
      <div className="historia-intro">
        <h2 id="historia-titulo">La montaña que ayudó a medir la Tierra</h2>
        <p>
          Sagrado para los Andes, medido por científicos y escalado por
          viajeros. Estas son algunas de sus historias.
        </p>
        <dl className="cifras">
          <div>
            <dt>6.263 m</dt>
            <dd>sobre el nivel del mar</dd>
          </div>
          <div>
            <dt>6.384 km</dt>
            <dd>desde el centro de la Tierra, más que el Everest</dd>
          </div>
        </dl>
      </div>

      <ol className="linea">
        {hitos.map((h) => (
          <li key={h.cuando} className="hito">
            <span className="cuando">{h.cuando}</span>
            <h3>{h.titulo}</h3>
            <p>{h.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
