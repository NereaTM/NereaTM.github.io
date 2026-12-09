# Portfolio de Nerea Tomás Martín

Portfolio personal de una desarrolladora Full Stack Junior con preferencia por el backend (Java y Spring Boot). Es una página única con seis secciones: inicio, sobre mí, proyectos, trayectoria, tecnologías y contacto. El proyecto destacado es FanCollector, el trabajo de fin de grado.

Hecho con React 19, TypeScript y Vite. No tiene backend: se compila a archivos estáticos.

## Puesta en marcha

Requiere Node 24 (las pruebas usan el soporte de TypeScript integrado en Node).

```bash
npm install
npm run dev
```

En PowerShell, si `npm` está bloqueado por la política de scripts, usa `npm.cmd`.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo de Vite |
| `npm run typecheck` | Comprobación de tipos |
| `npm run lint` | ESLint |
| `npm test` | Pruebas con `node:test` |
| `npm run build` | Compilación de producción en `dist/` |
| `npm run preview` | Sirve la compilación de `dist/` |

## Estructura

```
src/
  App.tsx              Cabecera, las seis secciones, pie y fondo
  sections/            Una carpeta por sección de la página
    hero/ about/ timeline/ technologies/ contact/
    projects/          Listado, tarjeta, diálogo, ficha, enlaces y capturas
      fanCollector/    Presentación, ficha técnica y modelo de datos del TFG
  components/
    layout/            Header, Navigation, Footer, ParticleBackground
    ui/                Piezas reutilizables (LinkIcon)
  data/                Contenido: proyectos, trayectoria, tecnologías y perfil
  services/            Llamadas externas: API de GitHub
  hooks/               Lógica con estado: contador de repositorios
  utils/               Funciones puras
  types/               Un archivo de tipos por dominio
  styles/              Un CSS por área, cada uno con su adaptación a móvil
  assets/              Retrato, logo, CV, iconos y capturas de proyectos
tests/                 Pruebas de servicios, utilidades y coherencia de los datos
```

Cada carpeta tiene una sola responsabilidad:

- **`data/` solo contiene contenido.** Para cambiar un texto, una fecha o un proyecto no hace falta tocar componentes.
- **`services/` es el único sitio que hace peticiones** a servicios externos.
- **`sections/` y `components/` solo presentan.** La lógica con estado que no es de interfaz está en `hooks/`.
- **Los estilos se importan una vez en `src/main.tsx`**, con `tokens.css` y `base.css` primero. Las reglas de móvil van al final del archivo del área a la que afectan.

## Contenido

- **Proyectos**: `src/data/projects.ts`. La ficha ampliada de FanCollector está en `src/data/fanCollectorCaseStudy.ts`.
- **Trayectoria y formación**: `src/data/timeline.ts`.
- **Tecnologías**: `src/data/technologies.ts`. Cada herramienta enlaza con los proyectos que la usan mediante su `id`.
- **CV**: sustituir `src/assets/cv-nerea-tomas.pdf` y volver a compilar.
- **Capturas de proyectos**: se guardan en `src/assets/projects/<proyecto>/<nombre>`, con la misma ruta que la clave `key` de cada captura en `src/data/projects.ts`. Los tests fallan si una captura declarada no tiene su archivo.

## Contacto

La sección de contacto muestra el email, LinkedIn y el CV. El email y los enlaces se editan en `src/data/profile.ts`.

## Accesibilidad

- Navegación con enlaces nativos, salto al contenido y foco visible.
- Menú desplegable hasta 900 px, con `aria-expanded` y cierre con Escape, al navegar y al pulsar fuera.
- El diálogo de proyecto es un `<dialog>` modal nativo: deja inactivo el resto de la página y devuelve el foco al botón que lo abrió.
- Las animaciones respetan `prefers-reduced-motion` y el fondo se pausa en pestañas ocultas.

## Licencias

Los iconos de marcas proceden de Devicon. La atribución y la licencia están en `src/assets/technologies/`.
