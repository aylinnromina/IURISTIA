# IURISTIA

Aplicación web de formación, consultoría y soluciones jurídico-empresariales.

## Estructura

```text
IURISTIA/
├── frontend/   React + TypeScript + Vite
└── backend/    Java 21 + Spring Boot
```

## Ejecutar el frontend

Requiere Node.js 22.

```powershell
cd frontend
npm install
npm run dev
```

Abrir: http://localhost:5173

## Ejecutar el backend

Requiere Java 21.

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

API: http://localhost:8081/api/public/courses

## Cómo se conectan

`frontend/src/services/api.ts` consulta las API de Spring Boot. Si Java no está
encendido, el frontend utiliza temporalmente los cursos de
`frontend/src/data.ts` para que el diseño continúe visible.

Endpoints disponibles:

- `GET /api/public/courses`
- `GET /api/public/courses/{slug}`
- `POST /api/public/contact`
- `GET /actuator/health`

## Cambiar WhatsApp

Editar:

```text
frontend/src/data.ts
```

Reemplazar `whatsappNumber` usando país + lada + número, solamente dígitos.

## Cambiar enlaces de Hotmart

Mientras no existan enlaces definitivos, los cursos llevan al marketplace de
Hotmart. Deben cambiarse en:

- `frontend/src/data.ts` para el respaldo local.
- `backend/.../course/CourseController.java` para la API Java.

## Pendientes antes de publicar

- Sustituir cursos, precios y enlaces por información aprobada.
- Confirmar número de WhatsApp.
- Conectar el formulario con correo o almacenamiento.
- Completar y revisar jurídicamente el aviso de privacidad.
- Implementar autenticación únicamente si queda incluida en el alcance.
- Cambiar H2 por PostgreSQL y configurar variables de producción.
