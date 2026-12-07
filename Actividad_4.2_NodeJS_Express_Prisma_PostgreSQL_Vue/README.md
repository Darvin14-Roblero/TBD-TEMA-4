# Actividad 4.2 — API Node.js + Express + Prisma + PostgreSQL y frontend Vue

Proyecto académico CRUD de productos. Incluye backend REST y frontend Vue 3.

## Requisitos
- Node.js 20 o superior (recomendado Node 22 LTS).
- npm.
- PostgreSQL instalado y en ejecución.
- Una base de datos vacía llamada `actividad42_db` (se puede crear desde DBeaver).

## 1. Crear la base de datos
En DBeaver, conéctate a tu servidor PostgreSQL y ejecuta:

```sql
CREATE DATABASE actividad42_db;
```

## 2. Configurar el backend
Abre una terminal en la carpeta `backend`:

```powershell
npm install
Copy-Item .env.example .env
```

Abre `backend/.env` y cambia `TU_PASSWORD` por la contraseña real de tu usuario PostgreSQL. Si tu usuario no es `postgres`, cambia también ese nombre.

Ejemplo:
`DATABASE_URL="postgresql://postgres:MiClave@localhost:5432/actividad42_db?schema=public"`

Después ejecuta:

```powershell
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

La API estará en `http://localhost:3000`. Mantén esta terminal abierta.

## 3. Probar la API
- `GET http://localhost:3000/` — comprobar que la API responde.
- `GET http://localhost:3000/api/productos` — listar productos.
- `POST http://localhost:3000/api/productos` — crear.
- `GET http://localhost:3000/api/productos/1` — consultar por ID.
- `PUT http://localhost:3000/api/productos/1` — actualizar.
- `DELETE http://localhost:3000/api/productos/1` — eliminar.

Ejemplo de JSON para POST y PUT:

```json
{
  "nombre": "Teclado",
  "descripcion": "Teclado USB",
  "precio": 350.00,
  "stock": 15
}
```

## 4. Ejecutar el frontend Vue
Abre OTRA terminal en `frontend`:

```powershell
npm install
npm run dev
```

Abre la dirección que Vite muestre, normalmente `http://localhost:5173`.

## Cómo funciona
Vue realiza solicitudes HTTP con `fetch()` a Express. Express recibe las rutas `/api/productos` y utiliza Prisma Client para consultar, insertar, actualizar o eliminar filas de PostgreSQL. Prisma obtiene la conexión desde `DATABASE_URL` en el archivo `.env`.

## Importante
- No se incluyen `node_modules`, archivos `.env` ni contraseñas. Se descargan/generan localmente con los comandos indicados.
- No ejecutes `npm audit fix --force` como solución automática; puede introducir cambios incompatibles.
- El proyecto usa PostgreSQL. No requiere H2 ni Java.
