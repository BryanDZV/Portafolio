# Portafolio personal

[![CI](https://github.com/BryanDZV/Portafolio/actions/workflows/ci.yml/badge.svg)](https://github.com/BryanDZV/Portafolio/actions/workflows/ci.yml)
![Next.js 16](https://img.shields.io/badge/Next.js-16-black)
![React 19](https://img.shields.io/badge/React-19-149ECA)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4)

Portafolio web de Bryan Zavala, desarrollado como una aplicación real para mostrar mis proyectos y practicar cómo se conectan una interfaz moderna, una API propia, autenticación y un backend externo.

El proyecto tiene dos objetivos:

1. Presentar mi perfil, tecnologías, proyectos y formas de contacto.
2. Servirme como laboratorio de aprendizaje para entender mejor Next.js, React, TypeScript, accesibilidad, rendimiento y comunicación con un backend.

> Soy desarrollador junior. Este README explica las decisiones con palabras sencillas y señala también qué partes están en evolución. Prefiero mostrar el estado real del proyecto antes que presentar como terminado algo que todavía estoy aprendiendo.

## Demo

- Web pública: [portafolio.bryanzavala.com](https://portafolio.bryanzavala.com/es)
- Idiomas disponibles: español (`/es`) e inglés (`/en`)
- Código del backend: [BryanDZV/portafolioBackend](https://github.com/BryanDZV/portafolioBackend)

## Índice

- [Demo](#demo)
- [Qué hace la aplicación](#qué-hace-la-aplicación)
- [Arquitectura general](#arquitectura-general)
- [Stack tecnológico](#stack-tecnológico)
- [Estructura principal](#estructura-principal)
- [Rutas principales](#rutas-principales)
- [Contrato esperado del backend](#contrato-esperado-del-backend)
- [Instalación local](#instalación-local)
- [Scripts disponibles](#scripts-disponibles)
- [Pruebas actuales](#pruebas-actuales)
- [Decisiones que estoy practicando](#decisiones-que-estoy-practicando)
- [Áreas de mejora](#áreas-de-mejora)
- [Objetivo profesional](#objetivo-profesional)
- [Licencia](#licencia)

## Qué hace la aplicación

### Parte pública

- Hero inicial con presentación, llamada a la sección de proyectos y enlaces sociales.
- Carrusel de tecnologías.
- Proyectos destacados en la portada, cargados desde el backend.
- Página de proyectos con todos los trabajos agrupados en Frontend, Backend y Full Stack, y un botón para mostrar primero la categoría Full Stack.
- Página de detalle para cada proyecto.
- Página "Sobre mí" con experiencia, habilidades y stack tecnológico.
- Página de contacto con email, ubicación, redes sociales y formulario de contacto (se activa con `CONTACT_FORM_ENABLED`).
- Cambio de idioma entre español e inglés.
- Cambio entre tema claro y oscuro.
- Animaciones con Framer Motion, respetando la preferencia del usuario por reducir movimiento.
- Cursor visual con estela en dispositivos que tienen un ratón preciso. En móviles se desactiva para que tocar la pantalla no deje puntos visuales.
- Metadatos Open Graph y Twitter para que la web tenga una imagen correcta al compartirla en LinkedIn u otras plataformas.

### Panel privado

- Login de administración.
- Creación de proyectos.
- Edición de proyectos.
- Borrado de proyectos.
- Selección de categoría: `FRONTEND`, `BACKEND` o `FULLSTACK`.
- Introducción del stack tecnológico separado por comas.
- Envío opcional de enlaces a GitHub y a la demo.
- Subida de imágenes con límite de 5 MB y comprobación del tipo de archivo.
- Tabla para consultar los proyectos existentes.

El panel se encuentra en `/{idioma}/dashboard`. Si no existe una cookie de sesión, el usuario vuelve al login.

## Arquitectura general

El backend de Spring Boot no está incluido en este repositorio. Este proyecto contiene el frontend Next.js y una pequeña capa de servidor que se comunica con ese backend.

```mermaid
flowchart LR
   Usuario[Usuario del navegador] --> Next[Next.js]
   Next --> Paginas[Páginas públicas y panel]
   Next --> API[API Route /api/projects]
   Next --> Actions[Server Actions]
   API --> Spring[Backend Spring Boot externo]
   Actions --> Spring
   Spring --> Datos[Datos y gestión de proyectos]
```

### Flujo público de proyectos

1. El navegador solicita `/api/projects`.
2. La API Route llama a `getProjects`.
3. `getProjects` hace una petición `GET` al endpoint `/projects` del backend Spring Boot.
4. Next.js devuelve los proyectos al navegador.
5. La portada muestra los destacados y la página de proyectos los agrupa todos por categoría.
6. Si un proyecto antiguo no tiene categoría, se intenta deducir por sus tecnologías.

La consulta del servidor utiliza una revalidación de 300 segundos. La API también comunica una caché de 5 minutos y permite servir contenido antiguo durante otros 10 minutos mientras se actualiza.

```mermaid
sequenceDiagram
    participant N as Navegador
    participant X as Next.js
    participant S as Spring Boot
    N->>X: GET /api/projects
    alt Hay una copia de menos de 5 minutos
        X-->>N: Proyectos desde la caché
    else No hay copia reciente
        X->>S: GET /projects
        S-->>X: Lista de proyectos
        X->>X: Guarda la copia en caché
        X-->>N: Proyectos
    end
```

> El esquema está simplificado: cuando la copia caduca, Next.js puede servirla una vez más mientras pide la nueva.

### Flujo de administración

1. El usuario envía email y contraseña desde el login.
2. Una Server Action de Next.js llama a `/auth/login` en Spring Boot.
3. El backend devuelve un token JWT.
4. Next.js guarda el token en una cookie `httpOnly`.
5. Las acciones de crear, editar y borrar leen esa cookie y envían el token como `Authorization: Bearer ...`.
6. Después de una mutación, Next.js invalida las rutas y etiquetas de caché relacionadas con proyectos.

La validación definitiva de permisos debe hacerla el backend Spring Boot. El frontend comprueba que existe la cookie para proteger sus rutas y después envía el token al backend.

```mermaid
sequenceDiagram
    actor A as Administrador
    participant X as Next.js
    participant S as Spring Boot
    A->>X: Email y contraseña
    X->>S: POST /auth/login
    alt Credenciales correctas
        S-->>X: Token JWT
        X-->>A: Cookie httpOnly y paso al dashboard
        A->>X: Crea, edita o borra un proyecto
        X->>X: Lee el token de la cookie
        X->>S: Petición con Bearer token
        S-->>X: Cambio guardado
        X->>X: Invalida la caché de proyectos
        X-->>A: Panel actualizado
    else Credenciales incorrectas
        S-->>X: 401
        X-->>A: Vuelve al login con un aviso
    end
```

El navegador no habla directamente con Spring Boot, y el JavaScript de la página no puede leer el token porque la cookie es `httpOnly`.

## Stack tecnológico

### Aplicación

- **Next.js 16** con App Router: estructura de rutas, renderizado de servidor, API Routes y Server Actions.
- **React 19**: componentes y estado de la interfaz.
- **TypeScript**: tipos para proyectos, diccionarios, formularios y props.
- **Tailwind CSS 4**: estilos mediante clases utilitarias.
- **Framer Motion**: entradas, hover, pulsación, transiciones y animaciones de las tarjetas.
- **Lucide React, Tabler Icons y Simple Icons**: iconos y tecnologías visuales.
- **Lottie React**: animaciones de las páginas de perfil y contacto.
- **Zustand**: estado del tema claro/oscuro.

### Integración de datos

- **Spring Boot externo**: autenticación y operaciones CRUD de proyectos.
- **JWT**: token recibido del backend para identificar la sesión de administración.
- **FormData**: envío de formularios con imágenes.
- **Fetch de Next.js**: comunicación servidor-servidor con el backend.

Este repositorio no contiene Supabase, Drizzle ni una base de datos propia. Los datos pertenecen al backend Spring Boot que se configura mediante una variable de entorno.

### Calidad y rendimiento

- **ESLint**: reglas de calidad y errores comunes.
- **Prettier**: formato consistente.
- **TypeScript**: comprobación estática.
- **Jest + Testing Library**: pruebas de componentes.
- **Lighthouse CI**: comprobaciones de rendimiento, accesibilidad, buenas prácticas y SEO.
- **Gitleaks en GitHub Actions**: búsqueda de secretos publicados accidentalmente.
- **LazyMotion**: carga más ligera de las funcionalidades de Framer Motion.
- **Next/Image**: optimización de imágenes remotas y locales.

## Estructura principal

```text
.
├── public/
│   ├── avatar-og.png          # Imagen para LinkedIn/Open Graph
│   ├── images/                # Foto del hero
│   └── documents/             # Documentos públicos, como el CV
├── src/
│   ├── app/
│   │   ├── [lang]/
│   │   │   ├── (public)/      # Inicio, Proyectos, Sobre mí y Contacto
│   │   │   └── (admin)/       # Login y dashboard
│   │   ├── api/projects/      # API Route pública para proyectos
│   │   └── dictionaries/      # Traducciones es/en
│   ├── components/
│   │   ├── home/              # Hero, destacados, tarjetas y sección de proyectos
│   │   ├── layout/            # Navbar y Footer
│   │   ├── organisms/         # Bloques grandes: Sobre mí, Contacto y detalle de proyecto
│   │   ├── projects/          # Formulario y editor del panel
│   │   └── ui/                # Componentes reutilizables
│   ├── hooks/                 # Lógica reutilizable, como el cursor
│   ├── lib/
│   │   ├── admin/             # Sesión y validaciones
│   │   ├── security/          # Utilidades de seguridad
│   │   └── queries.ts         # Peticiones al backend
│   ├── store/                 # Estado global del tema
│   └── types/                 # Contratos TypeScript
├── .github/workflows/ci.yml   # Pipeline de GitHub Actions
├── jest.config.ts             # Configuración de pruebas
├── lighthouserc.js            # Configuración de Lighthouse CI
├── next.config.ts             # Configuración de Next.js
└── package.json               # Scripts y dependencias
```

## Rutas principales

| Ruta                 | Uso                                                             |
| -------------------- | --------------------------------------------------------------- |
| `/`                  | Redirige al idioma detectado por el navegador                   |
| `/es`                | Inicio en español                                               |
| `/en`                | Inicio en inglés                                                |
| `/es/proyectos`      | Todos los proyectos, agrupados por categoría (también en `/en`) |
| `/es/proyectos/[id]` | Detalle de un proyecto (también en `/en`)                       |
| `/es/about`          | Página Sobre mí en español                                      |
| `/en/about`          | Página Sobre mí en inglés                                       |
| `/es/contacto`       | Página de contacto en español                                   |
| `/en/contacto`       | Página de contacto en inglés                                    |
| `/es/login`          | Login de administración                                         |
| `/es/dashboard`      | Gestión privada de proyectos                                    |
| `/api/projects`      | Lectura de proyectos para la web pública                        |

El archivo `src/proxy.ts` detecta el idioma preferido del navegador y redirige las rutas que no tienen idioma a `/es` o `/en`.

```mermaid
flowchart TD
    U[Visita una URL] --> I{¿Lleva idioma?}
    I -->|Sí, /es o /en| P[Muestra la página]
    I -->|No| L[Mira el idioma del navegador]
    L -->|Inglés| E[Redirige a /en]
    L -->|Español u otro| S[Redirige a /es]
```

## Contrato esperado del backend

La variable `NEXT_PUBLIC_API_URL` debe apuntar a la raíz de la API del backend. En desarrollo, el valor habitual es `http://localhost:8080/api`.

| Método   | Endpoint        | Uso                                                           |
| -------- | --------------- | ------------------------------------------------------------- |
| `POST`   | `/auth/login`   | Recibe email y contraseña y devuelve un token                 |
| `GET`    | `/projects`     | Devuelve la lista de proyectos                                |
| `POST`   | `/projects`     | Crea un proyecto y recibe una imagen como multipart/form-data |
| `PUT`    | `/projects/:id` | Actualiza un proyecto                                         |
| `DELETE` | `/projects/:id` | Borra un proyecto                                             |

El formulario del frontend usa nombres visuales como `imageFile`, `techStack`, `githubUrl` y `liveUrl`. Las Server Actions adaptan algunos nombres al contrato que espera Java antes de enviar la petición.

### Flujo del formulario de contacto

El frontend ya incluye el formulario, pero el backend todavía no tiene el endpoint `POST /api/contact`. Hasta que exista, los envíos reales devuelven un error controlado y el formulario debe permanecer desactivado en producción (`CONTACT_FORM_ENABLED=false`).

```mermaid
flowchart LR
    V[Visitante] --> A[Server Action sendContactAction]
    A --> C{Trampa, validación y límite por IP}
    C -->|Bot o error| R[Éxito silencioso o error controlado]
    C -->|Datos válidos| S[Spring Boot<br/>POST /contact · pendiente]
```

## Instalación local

### Requisitos

- Git.
- Node.js `24.8.0`, indicado en `.nvmrc`.
- npm (viene con Node.js).
- El [backend Spring Boot](https://github.com/BryanDZV/portafolioBackend) arrancado en local. Los pasos están en su README.

### Preparar un PC nuevo (solo la primera vez)

1. Clona el repositorio:

   ```bash
   git clone https://github.com/BryanDZV/Portafolio.git
   cd Portafolio
   ```

2. Instala las dependencias. `node_modules` no se sube a GitHub, por eso hay que hacerlo en cada PC:

   ```bash
   npm install
   ```

3. Crea `.env.local` a partir de la plantilla. Este archivo está ignorado por Git, así que no viaja con el clone:

   ```bash
   cp .env.example .env.local
   ```

   Para trabajar en local no hay que cambiar nada: la plantilla ya trae los valores correctos.

4. Arranca primero el backend y después Next.js:

   ```bash
   npm run dev
   ```

5. Abre [http://localhost:3000/es](http://localhost:3000/es). Deben verse los proyectos de ejemplo del backend. La primera carga puede tardar un poco.

Si el backend no está encendido, la interfaz pública muestra un estado vacío en la sección de proyectos y registra el error en el servidor. El login y las operaciones del panel sí necesitan que Spring Boot esté disponible.

### El día a día

1. En la carpeta del backend: `docker compose up -d` y arrancar Spring Boot con el perfil `dev`.
2. En la carpeta del frontend: `git pull` y `npm run dev`. Si `package.json` ha cambiado, `npm install` antes.

### Variables de entorno

- `NEXT_PUBLIC_API_URL`: dónde está el backend. Decide qué datos se ven.
- `NEXT_PUBLIC_SITE_URL`: dónde está este frontend. Se utiliza para construir las URLs absolutas de Open Graph. Va sin `/es` al final.
- `CONTACT_FORM_ENABLED`: activa el formulario de contacto. En local se puede poner `true`; en producción solo debe ponerse `true` cuando el backend tenga `POST /api/contact`.

| Variable               | En local                    | En producción                                 |
| ---------------------- | --------------------------- | --------------------------------------------- |
| `NEXT_PUBLIC_API_URL`  | `http://localhost:8080/api` | URL del backend en Render + `/api`            |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000`     | `https://portafolio.bryanzavala.com`          |
| `CONTACT_FORM_ENABLED` | `true`                      | `true` solo cuando exista `POST /api/contact` |

Los valores de producción se configuran en el panel del servicio donde está desplegada la web, no en `.env.local`. Al hacer `git push` no hay que cambiar nada. Si se modifica una variable en ese panel, hay que volver a desplegar.

### Trabajar solo en el frontend, sin backend local

Para cambios visuales se puede usar el backend de producción. En `.env.local` se cambia solo `NEXT_PUBLIC_API_URL` por la URL de Render terminada en `/api`, y se reinicia `npm run dev`.

> **Cuidado:** son los datos reales. Lo que se cree, edite o borre desde el panel cambia la web publicada.

### Si algo falla

| Qué pasa                                | Qué hacer                                                                                                                             |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| La web se abre, pero sin proyectos      | Abre `http://localhost:8080/api/projects`. Si devuelve `[]` o no carga, el problema está en el backend: revisa su README.             |
| El backend devuelve proyectos y aquí no | Next.js guarda la respuesta 5 minutos. Para no esperar, para el servidor, borra la carpeta `.next` y vuelve a ejecutar `npm run dev`. |
| He cambiado `.env.local` y no se nota   | Para el servidor con `Ctrl + C` y vuelve a arrancarlo.                                                                                |
| Aparece `Slow filesystem detected`      | Es un aviso, no un error: el disco va lento. Funciona igual, pero más despacio.                                                       |

## Scripts disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Compilación de producción
npm run start        # Arranca la compilación de producción
npm run lint         # Ejecuta ESLint
npm test             # Ejecuta las pruebas de Jest
npm run test:watch   # Ejecuta Jest observando cambios
npm run format       # Formatea todos los archivos compatibles
npm run format:check # Comprueba el formato sin modificar archivos
npm run lhci:autorun # Ejecuta Lighthouse CI
npm run ci:local     # Lint + formato + TypeScript + build
```

Al hacer un commit, Husky ejecuta Prettier automáticamente sobre los archivos preparados para ese commit.

El comando más útil antes de subir cambios es:

```bash
npm run ci:local
```

El pipeline de GitHub añade además pruebas, Gitleaks y Lighthouse CI. Se ejecuta en pushes a cualquier rama y en pull requests hacia `main`.

```mermaid
flowchart LR
    A[git push] --> B[Instala<br/>dependencias]
    B --> C[Formato<br/>y tipos]
    C --> D[Gitleaks<br/>busca secretos]
    D --> E[ESLint<br/>y pruebas]
    E --> G[Build de<br/>producción]
    G --> H[Lighthouse<br/>CI]
```

Si un paso falla, los siguientes no se ejecutan y el commit queda marcado en rojo.

## Pruebas actuales

Las pruebas existentes están centradas en la lógica del formulario de contacto y el comportamiento visible de los componentes:

- `contact-form`: valida los campos, normaliza espacios y saltos de línea y detecta el campo trampa.
- `ContactForm`: envía los datos, muestra errores con foco y alerta accesible, y permite enviar otro mensaje.
- `ProjectCard`: muestra título, imagen, tecnologías, enlaces y fallback cuando faltan datos.
- `Button`: renderiza un botón accesible.
- `LanguageSwitcher`: cambia de `/es/contacto` a `/en/contacto` conservando la página actual.

La dependencia de Playwright está instalada para poder añadir pruebas E2E, pero todavía no existe un flujo E2E configurado en los scripts actuales. El siguiente paso razonable sería probar el login y el CRUD con un backend de pruebas.

## Decisiones que estoy practicando

### Server Components y Client Components

Las páginas y consultas que no necesitan interacción pueden ejecutarse en el servidor. Los componentes que usan `useState`, eventos, animaciones o APIs del navegador llevan `"use client"`.

Esto ayuda a enviar menos JavaScript al navegador y separa la lógica de servidor de la interacción visual.

### Server Actions

El login y las operaciones del dashboard usan funciones de servidor. El formulario no llama directamente al backend desde el navegador: Next.js recibe los datos, lee la cookie de sesión y hace la petición al backend desde el servidor.

### Tipado con TypeScript

Los tipos de `Project`, los diccionarios y los formularios describen los datos que espera cada parte. El objetivo es detectar errores antes de ejecutar la aplicación, por ejemplo enviar un campo que no existe o utilizar una categoría desconocida.

### Caché y revalidación

Los proyectos no se solicitan al backend en cada render. Next.js conserva el resultado durante un tiempo y las Server Actions invalidan esa caché después de crear, editar o borrar un proyecto.

### Accesibilidad y movimiento

Los botones y enlaces usan estados de foco visibles para poder navegar con teclado. Las animaciones consultan `prefers-reduced-motion` y el cursor personalizado solo se activa cuando hay un puntero preciso.

## Áreas de mejora

- Validar de forma uniforme todos los campos del proyecto dentro de las Server Actions antes de llamar al backend.
- Añadir pruebas para login, creación, edición, borrado y errores del backend.
- Añadir pruebas E2E con Playwright.
- Mejorar la validación criptográfica de la sesión en Next.js, dejando la autorización final en Spring Boot.
- Revisar el rate limiting para asegurar que se aplica en las acciones que lo necesitan y que funciona correctamente en un entorno distribuido.
- Añadir estados de error más específicos para cuando el backend no está disponible.
- Seguir revisando Lighthouse y el tamaño de JavaScript enviado al navegador.
- Mejorar la imagen social para que mantenga una composición panorámica de aproximadamente 1200 x 630 píxeles.

## Objetivo profesional

Este proyecto representa mi forma de aprender: construir una funcionalidad, entender qué problema resuelve, comprobarla y dejar documentado el razonamiento. No pretende ser un framework ni una solución universal; es una aplicación personal en evolución donde practico frontend, integración con APIs, autenticación, validación, rendimiento y calidad de código.

## Licencia

Proyecto personal de Bryan Zavala. El código está publicado con fines de portfolio y aprendizaje.
