# Frontend - Proyecto Final: Gestión de Tareas con React

Este es el frontend de la aplicación de gestión de tareas desarrollada con React, TypeScript y Vite.

## Descripción

La aplicación permite:

- Iniciar sesión y registrarse con autenticación JWT.
- Ver el perfil del usuario.
- Crear, editar, eliminar y marcar tareas como completadas o pendientes.
- Visualizar un contador de tareas pendientes.
- Navegar entre rutas privadas y públicas.

## Estructura principal

- `src/App.tsx`: entrada principal del proyecto (vacía, ya que la lógica de rutas está en `AppRouter`).
- `src/routes/AppRouter.tsx`: define las rutas públicas y privadas de la app.
- `src/routes/PublicRouter.tsx`: controla el acceso a rutas públicas.
- `src/layouts/PrivateLayout.tsx`: layout para rutas autenticadas.
- `src/pages/public/`: páginas de login, registro y not found.
- `src/pages/private/`: páginas de perfil (`PerfilPage`) y tareas (`TaskPage`).
- `src/hooks/useAxios.ts`: hook personalizado para enviar el token JWT en cada petición.
- `src/lib/axiosCliente.ts`: cliente Axios configurado con base URL.
- `src/config/env.ts`: configuración de variables de entorno de Vite.

## Dependencias clave

- `react` / `react-dom`
- `react-router-dom` para navegación de páginas.
- `axios` para llamadas HTTP.
- `@mui/material`, `@mui/icons-material` y `@mui/x-data-grid` para la interfaz.
- `zod` para validaciones.

## Scripts disponibles

- `npm run dev`: inicia el servidor de desarrollo de Vite.
- `npm run build`: genera el build de producción.
- `npm run preview`: sirve el build de producción localmente.
- `npm run lint`: ejecuta ESLint.
- `npm run deploy`: despliega el build a GitHub Pages usando `gh-pages`.

## Variables de entorno

En el frontend se usa la variable:

- `VITE_API_URL`: URL base de la API backend.

Ejemplo en `.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

## Rutas de la aplicación

- `/login`: página de inicio de sesión.
- `/user`: página de registro de usuario.
- `/perfil`: página del perfil del usuario (ruta privada).
- `/tasks`: página de tareas y contador de tareas pendientes (ruta privada).

## Uso

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Crear un archivo `.env` con `VITE_API_URL`.
3. Ejecutar la app:
   ```bash
   npm run dev
   ```
4. Abrir el navegador en la URL que indique Vite, por ejemplo `http://localhost:5173`.


