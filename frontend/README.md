# Gestión de estudiantes

Frontend React para la aplicación de evaluación final. Consume la API Spring Boot, envía el token JWT en las solicitudes protegidas y guarda la sesión en `localStorage`.

## Requisitos

- Node.js y npm
- Backend ejecutándose en `http://localhost:8081` y MySQL disponible

## Ejecución local

Desde esta carpeta instala las dependencias y levanta Vite:

```bash
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`. Para usar otra URL del backend, define `VITE_API_URL` antes de iniciar Vite; por defecto se utiliza `http://localhost:8081`.

## Verificación

```bash
npm run lint
npm run build
```
