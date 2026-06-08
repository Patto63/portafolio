# Portafolio de Patricio Salazar

Sitio web personal construido con Next.js, React y TypeScript. Incluye secciones de inicio, sobre mí, habilidades, proyectos destacados y contacto, con un diseño oscuro, responsivo y preparado para desplegarse en Vercel.

## Requisitos

- Node.js 18 o superior
- npm

## Ejecutar en local

1. Instala dependencias:

```bash
npm install
```

2. Inicia el servidor de desarrollo:

```bash
npm run dev
```

3. Abre `http://localhost:3000` en tu navegador.

## Despliegue en Vercel

1. Sube este repositorio a GitHub.
2. Entra a Vercel y selecciona **New Project**.
3. Importa el repositorio.
4. Vercel detectará automáticamente Next.js gracias a `vercel.json`.
5. Haz deploy.

## Estructura

- `pages/` rutas y páginas del sitio
- `components/` componentes reutilizables
- `data/portfolio.ts` contenido centralizado del portafolio
- `public/img/` recursos estáticos, incluido el avatar

## Ajustes sugeridos

- Cambia las URLs de GitHub por tus repositorios reales.
- Si quieres, reemplaza el avatar SVG por una foto personal.
- Puedes extender la sección de proyectos con capturas o casos de estudio más largos.