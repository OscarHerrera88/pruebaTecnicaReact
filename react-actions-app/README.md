Frontend React – Gestión de Acciones

Este proyecto es una aplicación web desarrollada en React 18 cuyo objetivo es consumir APIs REST autenticadas, manejar estado, formularios y operaciones CRUD completas, siguiendo buenas prácticas de arquitectura y experiencia de usuario.

Lo desarrollé como parte de una prueba técnica Frontend, priorizando claridad en el código, estructura escalable y una UI moderna de estilo corporativo.

Ejecución local

Para ejecutar el proyecto en local:

npm install
npm run dev


La aplicación queda disponible en:

http://localhost:5176

credenciales para iniciar sesión
USER: a.berrio@yopmail.com
PASSWORD: AmuFK8G4Bh64Q1uX+IxQhw==
Tecnologías utilizadas

Durante el desarrollo utilicé:

React 18

TypeScript
Vite
Axios

React Hook Form
React Router DOM
CSS personalizado (sin frameworks)
Autenticación JWT

Estructura del proyecto

Organicé el proyecto separando responsabilidades para facilitar mantenimiento y escalabilidad:

src/
│
├── api/
│   ├── axios.ts            # Configuración base de Axios e interceptor JWT
│   ├── auth.api.ts         # Autenticación (Login)
│   └── actions.api.ts      # CRUD de acciones
│
├── components/
│   ├── Modal.tsx           # Modal reutilizable
│   ├── ConfirmModal.tsx 
│   ├── Sidebar.tsx         # Sidebar corporativo
│   └── PrivateRoute.tsx    # Protección de rutas privadas
│
├── pages/
│   ├── Login.tsx
│   ├── CreateAction.tsx
│   └── Dashboard.tsx
│
├── styles/
│   ├── login.css
│   ├── modal.css
│   ├── dashboard.css
│   └── sidebar.css
│
├── assets/
│   └── logo.png
│
├── App.tsx
└── main.tsx

Autenticación
Implementé el flujo de autenticación usando JWT.

Endpoint
POST /api/Authentication/Login

Flujo implementado

El usuario ingresa email y contraseña.
El backend retorna un token JWT (string plano).
Guardo el token en localStorage.
Axios adjunta automáticamente el token en cada request mediante un interceptor.

Protejo las rutas privadas usando un componente PrivateRoute.

Dashboard – Gestión de Acciones

El dashboard permite administrar acciones con un flujo completo de CRUD.

Funcionalidades

Listado paginado de acciones.
Estados de UI: loading, empty state y error.

Crear acción (modal).

Editar acción (modal).
Eliminar acción (modal de confirmación).
Sidebar corporativo.
Diseño limpio, profesional y actual.

Endpoint listado
GET /api/v1/actions/admin-list?pageNumber=1&pageSize=10

Endpoints CRUD
POST   /api/v1/actions/admin-add
PUT    /api/v1/actions/admin-update/{id}
DELETE /api/v1/actions/admin-delete/{id}

Manejo de estado

Utilicé useState para estado local.
useEffect + useCallback para evitar renders innecesarios.
Formularios controlados.
Manejo explícito de errores y loading states.
Separación clara entre lógica, UI y servicios.

UI / UX

Me enfoqué en una experiencia moderna y empresarial:

Fondo con gradiente azul suave.
Sidebar fijo corporativo.
Cards con sombra y bordes suaves.
Modales centrados y accesibles.
Badges visuales para estados (Active / Inactive).
Botones con jerarquía visual (primary, secondary, danger, link).



Durante el desarrollo validé:

Login exitoso con credenciales válidas.
Mensaje de error con credenciales inválidas.
Redirección correcta al Dashboard.
Protección de rutas sin token.
Carga correcta del listado.
Funcionamiento de la paginación.
Creación de acciones.
Edición de acciones.
Eliminación con confirmación.
Manejo correcto de errores de API.

Decisiones técnicas importantes

El token del login no viene en un objeto, sino como string plano, por lo que se maneja directamente.

La estructura real del listado de acciones es:

{
  "data": {
    "data": []
  }
}


Validé esta estructura antes de renderizar para evitar errores en runtime.
Posibles mejoras:

Error Boundaries globales.
Notificaciones tipo toast.
Dark mode.
Manejo de roles y permisos.

👤 Autor

Oscar Herrera Calderon
Junior Developer

