# Chimborazo · El punto más cercano al sol

Página web interactiva sobre el volcán Chimborazo, el punto de la Tierra más alejado de su centro.

- **Portada en capas**: cielo, título y volcán superpuestos, con el título por detrás de la cumbre.
- **Modo día y noche**: al cambiar a noche, la oscuridad entra de izquierda a derecha y cruzan estrellas fugaces.
- **Historia**: una línea de tiempo desde el Taita Chimborazo de la cultura puruhá hasta la medición con GPS de 2016.
- **Adaptable a celular** y con animaciones que respetan la opción de reducir movimiento.

Hecha con React, TypeScript y Vite.

## Ejecutar en tu computadora

Necesitas Node.js 22.12 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:5173.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga automática |
| `npm run build` | Revisa los tipos y genera la versión de producción en `dist/` |
| `npm run preview` | Sirve la versión de producción para probarla |
| `npm run lint` | Revisa el código con Oxlint |

## Desplegar en Vercel

1. En [vercel.com/new](https://vercel.com/new), importa el repositorio de GitHub.
2. Vercel detecta Vite solo; la configuración ya está en `vercel.json`. Deja la carpeta raíz como está.
3. Pulsa **Deploy**.

Cada vez que subas cambios a la rama `main`, Vercel vuelve a desplegar la página.

## Estructura

```
src/
  App.tsx              Portada, barra de navegación y modo día/noche
  EstrellasFugaces.tsx Ráfaga de estrellas al llegar la noche
  Historia.tsx         Sección de historia con la línea de tiempo
  index.css            Colores (OKLCH) de cada modo y fuentes
  assets/              Fotos de la portada en WebP
public/                Ícono, imagen para compartir el enlace
```
