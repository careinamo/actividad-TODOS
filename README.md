# FastCo - Gestor de Tareas

Aplicación web para gestionar tareas (TODOs) con autenticación de usuario.

## Tecnologías

### Backend
- **Node.js** con Express
- **TypeScript** para tipado estático
- **Prisma** como ORM para la base de datos
- **SQLite** como base de datos (archivo local)

### Frontend
- **React** para la interfaz de usuario
- **TypeScript** para tipado estático
- **Vite** como servidor de desarrollo
- **Tailwind CSS** para estilos
- **TanStack Router** para navegación

## Requisitos

- Docker y Docker Compose instalados

## Cómo ejecutar

1. Clona el repositorio y entra a la carpeta:
   ```bash
   cd fastco
   ```

2. Levanta los servicios con Docker Compose:
   ```bash
   docker compose up --build
   ```

3. Espera a que ambos servicios estén listos. Verás mensajes como:
   ```
   backend-1  | 🚀 Servidor corriendo en http://localhost:3000
   frontend-1 | VITE ready in XXX ms
   ```

## Acceso a la aplicación

| Servicio | URL |
|----------|-----|
| **Frontend** | http://localhost:8000 |
| **Backend API** | http://localhost:3000 |

### Credenciales de acceso

```
Email: admin@fastcogroup.com
Contraseña: 123456
```

## Funcionalidades

- ✅ Crear, editar y eliminar tareas
- ✅ Marcar tareas como completadas
- ✅ Filtrar por estado (pendientes/completadas)
- ✅ Buscar tareas por texto
- ✅ Ordenar por fecha de creación
- ✅ Paginación de resultados
- ✅ Modo claro/oscuro

## Detener los servicios

```bash
docker compose down
```

## Estructura del proyecto

```
fastco/
├── backend/          # API REST con Express
├── frontend/         # Aplicación React
└── docker-compose.yml
```
