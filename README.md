# Calendario de Evaluaciones

Aplicación web para crear, consultar, editar y eliminar evaluaciones en un
calendario mensual. El frontend usa HTML, CSS y JavaScript; el servidor usa
Node.js con Express y los datos se guardan en PostgreSQL.

## Funciones incluidas

- Calendario mensual alineado de lunes a domingo.
- Creación de evaluaciones desde un día o desde el botón principal.
- Edición y eliminación de evaluaciones.
- Datos de nombre, fecha, asignatura, curso, tipo y descripción.
- Lista de próximas evaluaciones del mes.
- Diseño adaptable a computador, tablet y celular.
- Validación de datos tanto en el navegador como en el servidor.
- Creación y actualización automática de la tabla de PostgreSQL.
- Ruta de salud `/health` para Railway.

## Ejecutar localmente

Necesitas Node.js 20 o superior y PostgreSQL.

1. Duplica `.env.example` y llama `.env` a la copia.
2. Cambia `DATABASE_URL` por la dirección de tu base de datos local.
3. Mantén `DATABASE_SSL=false` para una base de datos local sin SSL.
4. Instala las dependencias y levanta la aplicación:

```bash
npm install
npm start
```

Abre `http://localhost:3000`.

## Subir a GitHub

La carpeta que contiene este README debe ser la raíz del repositorio:

```text
calendario-evaluaciones/
├── config/
├── controllers/
├── database/
├── models/
├── public/
├── routes/
├── package.json
├── railway.json
└── server.js
```

No subas el archivo `.env`; ya está excluido por `.gitignore`.

## Publicar en Railway

1. Crea un repositorio en GitHub y sube todos los archivos de esta carpeta.
2. En Railway, crea un proyecto y selecciona **Deploy from GitHub repo**.
3. Dentro del mismo proyecto agrega **Database → PostgreSQL**.
4. Abre el servicio de la aplicación y entra a **Variables**.
5. Agrega:

```text
DATABASE_URL=${{Postgres.DATABASE_URL}}
DATABASE_SSL=true
```

Si tu servicio PostgreSQL tiene otro nombre, reemplaza `Postgres` por ese
nombre en la referencia.

6. En **Settings → Networking**, selecciona **Generate Domain**.

La tabla se prepara automáticamente cada vez que la aplicación inicia. Railway
también entregará la variable `PORT`; no debes escribirla manualmente.

## API

| Método | Ruta | Acción |
|---|---|---|
| `GET` | `/api/evaluaciones` | Lista evaluaciones |
| `GET` | `/api/evaluaciones/:id` | Obtiene una evaluación |
| `POST` | `/api/evaluaciones` | Crea una evaluación |
| `PUT` | `/api/evaluaciones/:id` | Actualiza una evaluación |
| `DELETE` | `/api/evaluaciones/:id` | Elimina una evaluación |

El listado acepta los parámetros opcionales `desde`, `hasta` y `curso`.
