# Actividad 4.1 – API Spring Boot consumida desde Angular

Proyecto académico con backend Spring Boot y frontend Angular para administrar productos.

## Requisitos

- Java JDK 21.
- Maven 3.9 o superior.
- Node.js 20.11 o superior (compatible con Angular 19).
- npm.

## 1. Iniciar el backend

Abre una terminal en la carpeta `backend` y ejecuta:

```powershell
mvn spring-boot:run
```

La API quedará disponible en:

- `http://localhost:8080`
- Endpoint de productos: `http://localhost:8080/api/productos`
- Consola H2: `http://localhost:8080/h2-console`

Configuración de H2:
- JDBC URL: `jdbc:h2:file:./data/productosdb`
- User Name: `sa`
- Password: dejar vacío.

La base de datos se crea automáticamente en `backend/data` al iniciar la aplicación por primera vez. Esa carpeta está excluida de Git; contiene los registros locales.

## 2. Iniciar el frontend

Abre otra terminal en la carpeta `frontend` y ejecuta:

```powershell
npm.cmd install
npm.cmd start
```

Si PowerShell permite ejecutar `npm` normalmente, también puedes usar `npm install` y `npm start`.

Abre `http://localhost:4200`.

## 3. Endpoints disponibles

| Método | Ruta | Función |
|---|---|---|
| GET | `/api/productos` | Consultar todos los productos |
| GET | `/api/productos/{id}` | Consultar un producto por ID |
| POST | `/api/productos` | Registrar un producto |
| PUT | `/api/productos/{id}` | Actualizar un producto |
| DELETE | `/api/productos/{id}` | Eliminar un producto |

Ejemplo de JSON para POST y PUT:

```json
{
  "nombre": "Teclado",
  "descripcion": "Teclado USB",
  "precio": 350.50,
  "stock": 12
}
```

## 4. Orden de ejecución

1. Iniciar primero Spring Boot y mantener esa terminal abierta.
2. Iniciar Angular en una segunda terminal.
3. Abrir `http://localhost:4200`.
4. Registrar, editar y eliminar productos desde la interfaz.

## 5. Git

El repositorio raíz es la carpeta `Actividad_4.1_SpringBoot_Angular`. Inicializa Git desde esa carpeta, no desde `backend` o `frontend` por separado.

```powershell
git init
git add .
git commit -m "Actividad 4.1: API Spring Boot y frontend Angular"
```

Después crea un repositorio vacío en GitHub y agrega su URL como remoto siguiendo las instrucciones que GitHub muestre.

No subas `node_modules`, `target`, la carpeta `data` ni credenciales privadas.
