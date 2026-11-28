# Entorno Docker

Este repositorio reúne un frontend Next.js, una API Laravel y una base MySQL.
Docker Compose construye y ejecuta los servicios juntos.

## Cómo se conectan

```text
Navegador -> Next.js (3000)
Navegador -> Nginx -> PHP-FPM / Laravel (8000) -> MySQL (db:3306)
```

MySQL solo es accesible desde la red interna de Docker. Sus datos se guardan en
el volumen `mysql_data`. Al iniciar, Compose espera a que la base esté lista,
ejecuta las migraciones y después levanta la API y el frontend.

El frontend que está en el repositorio es actualmente un portafolio. Aunque
Compose configura las direcciones de la API, la interfaz aún no llama a los
endpoints de Laravel.

## Antes de iniciar

Necesitas Docker Engine, Docker Compose v2 y OpenSSL. Si todavía no tienes un
`.env` local, créalo desde la plantilla:

```bash
cp .env.example .env
```

Genera claves y contraseñas nuevas y copia las líneas resultantes a `.env`:

```bash
printf 'APP_KEY=base64:%s\n' "$(openssl rand -base64 32)"
printf 'JWT_SECRET=%s\n' "$(openssl rand -hex 32)"
printf 'MYSQL_ROOT_PASSWORD=%s\n' "$(openssl rand -hex 24)"
printf 'MYSQL_PASSWORD=%s\n' "$(openssl rand -hex 24)"
```

`DB_PASSWORD` debe tener el mismo valor que `MYSQL_PASSWORD`. Conserva
`APP_DEBUG=false` y no compartas el `.env`: está excluido de Git.

Para probar pagos, añade `STRIPE_KEY` y `STRIPE_SECRET` de tu cuenta de Stripe
en modo de prueba. `GITHUB_TOKEN` es opcional; sirve para aumentar el límite de
consultas a GitHub.

## Levantar los servicios

```bash
docker compose config --quiet
docker compose up --build -d
```

Abre el frontend en `http://localhost:3000` y la API en
`http://localhost:8000`. Puedes revisar el estado y los logs con:

```bash
docker compose ps
docker compose logs -f
```

Las migraciones se ejecutan automáticamente. Para cargar productos de ejemplo:

```bash
docker compose exec backend php artisan db:seed --force
```

Antes de desplegar, cambia `APP_URL` y `NEXT_PUBLIC_API_URL` por las URLs HTTPS
del entorno. Como `NEXT_PUBLIC_API_URL` se incluye al compilar Next.js, vuelve a
construir después de cambiarla.

## Decisiones de los Dockerfiles

El frontend tiene tres etapas: dependencias, compilación y ejecución. `npm ci`
usa el lockfile para instalar versiones consistentes. Next.js genera la salida
`standalone`, así que la imagen final incluye el servidor y los archivos que
necesita, y corre sin privilegios de root.

El backend instala las dependencias de Composer en una etapa PHP 8.2 CLI. La
imagen final usa PHP-FPM y Nginx; las herramientas de compilación no se quedan
en ella. El archivo `.dockerignore` evita enviar `.env`, dependencias locales y
pruebas al build.

MySQL usa la imagen oficial `mysql:8.0`. El volumen conserva sus datos al
detener los contenedores; `docker compose down -v` también borra ese volumen.
