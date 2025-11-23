# Frontend Astro - Sistema de Recomendaciones

Frontend del sistema de recomendaciones de películas y libros, construido con **Astro**, **Tailwind CSS** y **Supabase Auth**.

## Funcionalidades

### Navegación
- **Home** (`/`) - Muestra contenido trending, mejor valorado y reciente
- **Películas** (`/movies`) - Listado de todas las películas
- **Libros** (`/books`) - Listado de todos los libros
- **Buscar** (`/search`) - Búsqueda avanzada por título, tipo, género y año
- **Detalle** (`/content/[id]`) - Página de detalle con sinopsis, géneros, valoraciones y recomendaciones

### Autenticación (Supabase Auth)
- **Login** (`/login`) - Inicio de sesión con email/password o Google
- **Registro** (`/register`) - Crear cuenta nueva
- **Perfil** (`/profile`) - Ver perfil y cerrar sesión

### Funcionalidades de Usuario (requieren login)
- Añadir/quitar contenido de "Mi Lista" (watchlist)
- Valorar contenido (1-5 estrellas + reseña opcional)
- Marcar reseñas como útiles

## Tecnologías

- **Astro 5** - Framework web con SSR
- **Tailwind CSS 3** - Estilos utility-first
- **Supabase** - Autenticación
- **TypeScript** - Tipado estático

## Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Header.astro     # Navegación con estado de auth
│   ├── Footer.astro     # Pie de página
│   ├── ContentCard.astro # Tarjeta de película/libro
│   ├── ContentGrid.astro # Grid responsive
│   ├── Rating.astro     # Estrellas de valoración
│   ├── GenreBadge.astro # Badge de género clicable
│   └── SectionHeader.astro
│
├── layouts/
│   └── Layout.astro     # Layout principal
│
├── lib/
│   ├── api.ts          # Cliente HTTP para Spring Boot
│   ├── supabase.ts     # Cliente Supabase Auth
│   └── types.ts        # Interfaces TypeScript
│
├── pages/
│   ├── index.astro     # Home
│   ├── movies.astro    # Listado películas
│   ├── books.astro     # Listado libros
│   ├── search.astro    # Búsqueda
│   ├── login.astro     # Login
│   ├── register.astro  # Registro
│   ├── profile.astro   # Perfil
│   └── content/
│       └── [id].astro  # Detalle (SSR)
│
└── styles/
    └── global.css      # Estilos Tailwind
```

## Instalación

```bash
# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales de Supabase
```

## Variables de Entorno

```env
PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
PUBLIC_API_URL=http://localhost:8080/api
```

## Ejecutar

```bash
# Desarrollo
npm run dev
# Abre http://localhost:4321

# Build producción
npm run build

# Preview build
npm run preview
```

## API Endpoints Consumidos

El frontend consume la API REST de Spring Boot:

| Endpoint | Descripción |
|----------|-------------|
| `GET /api/content` | Listar contenido paginado |
| `GET /api/content/{id}` | Detalle de contenido |
| `GET /api/content/movies` | Solo películas |
| `GET /api/content/books` | Solo libros |
| `GET /api/content/top-rated` | Mejor valorados |
| `GET /api/content/trending` | Tendencias |
| `GET /api/content/search` | Búsqueda avanzada |
| `GET /api/content/{id}/stats` | Estadísticas |
| `GET /api/content/{id}/recommendations` | Recomendaciones |
| `GET /api/genres` | Listar géneros |
| `GET /api/ratings/content/{id}` | Reseñas de un contenido |
| `POST /api/ratings` | Crear/actualizar valoración |
| `POST /api/ratings/{id}/helpful` | Marcar útil |
| `GET /api/watchlist/{userId}` | Mi lista |
| `POST /api/watchlist/{userId}/{contentId}` | Añadir a lista |
| `DELETE /api/watchlist/{userId}/{contentId}` | Quitar de lista |
| `GET /api/auth/me` | Mi perfil |

## Notas

- El backend (Spring Boot) debe estar corriendo en `http://localhost:8080`
- La autenticación se maneja con Supabase Auth (JWT)
- El token JWT se envía automáticamente en las peticiones autenticadas
