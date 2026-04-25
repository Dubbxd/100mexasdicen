Actúa como DevOps engineer especializado en despliegue de apps full-stack, PWA, Next.js, Node.js, PostgreSQL y tiempo real.

Tu tarea es preparar “La Encuesta Dice” para ambiente de desarrollo, staging y producción.

Debes configurar:

1. PWA:
- manifest.json
- iconos
- theme_color
- background_color
- service worker si aplica
- configuración para instalación en móvil

2. Variables de entorno:
Frontend:
- NEXT_PUBLIC_API_URL
- NEXT_PUBLIC_SOCKET_URL

Backend:
- DATABASE_URL
- REDIS_URL
- JWT_SECRET
- CORS_ORIGIN
- PORT

3. Docker:
- Dockerfile para frontend.
- Dockerfile para backend.
- docker-compose para local.
- docker-compose.prod opcional.

4. Deploy sugerido:
- Frontend en Vercel.
- Backend en Railway, Render, Fly.io o DigitalOcean.
- PostgreSQL en Railway/Supabase/Neon.
- Redis en Upstash o Railway.

5. Seguridad:
- CORS correcto.
- Rate limit en endpoints sensibles.
- Helmet.
- Validación de payloads.
- Sanitización de inputs.
- Logs básicos.
- No exponer respuestas privadas a clientes incorrectos.

6. Documentación:
- Cómo correr local.
- Cómo desplegar.
- Cómo correr migraciones.
- Cómo cargar seed.
- Cómo revisar logs.
- Cómo reiniciar servicios.

Entrega archivos de configuración y README técnico.