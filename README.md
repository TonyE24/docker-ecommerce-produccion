# E-commerce: ecosistema Docker

Entorno de producción compuesto por un frontend Next.js, una API Laravel y
MySQL 8. Los servicios se construyen y ejecutan con Docker Compose.

## Arquitectura

```text
Navegador ── :3000 ──> Next.js
                         │
                         └── backend:8000 ──> Nginx ──> PHP-FPM / Laravel
                                                    │
                                                    └── db:3306 ──> MySQL 8
```

La base de datos solo está disponible dentro de la red de Docker y persiste en
el volumen `mysql_data`. El servicio `migrate` espera a que MySQL esté sano y
ejecuta las migraciones antes de iniciar la API.

> El código frontend actual es un portafolio Next.js. Compose configura las
> direcciones de la API, pero la interfaz todavía no consume los endpoints de
> Laravel; si la evaluación exige una tienda integrada, esa conexión queda
> pendiente.

## Requisitos

- Docker Engine y Docker Compose v2.
- OpenSSL para generar claves y contraseñas locales.

## Configuración e inicio

1. Crea el archivo local de variables si aún no existe:

   ```bash
   cp .env.example .env
   ```

2. Genera valores únicos y cópialos en las variables correspondientes de
   `.env`:

   ```bash
   printf 'APP_KEY=base64:%s\n' "$(openssl rand -base64 32)"
   printf 'JWT_SECRET=%s\n' "$(openssl rand -hex 32)"
   printf 'MYSQL_ROOT_PASSWORD=%s\n' "$(openssl rand -hex 24)"
   printf 'MYSQL_PASSWORD=%s\n' "$(openssl rand -hex 24)"
   ```

   Usa el mismo valor para `MYSQL_PASSWORD` y `DB_PASSWORD`. Mantén `APP_DEBUG`
   en `false`. `.env` está excluido de Git; no compartas sus valores.
   Antes de desplegar, reemplaza `APP_URL` y `NEXT_PUBLIC_API_URL` por las
   direcciones públicas con HTTPS. `NEXT_PUBLIC_API_URL` se incorpora durante
   el build, así que vuelve a construir el frontend después de cambiarlo.

3. Valida la configuración y levanta el ecosistema:

   ```bash
   docker compose config --quiet
   docker compose up --build -d
   ```

   La API estará en `http://localhost:8000` y el frontend en
   `http://localhost:3000`. Para revisar el estado y los registros:

   ```bash
   docker compose ps
   docker compose logs -f
   ```

4. Opcionalmente, carga los datos de productos de ejemplo:

   ```bash
   docker compose exec backend php artisan db:seed --force
   ```

## Credenciales que debes aportar

- `APP_KEY`, `JWT_SECRET` y las contraseñas MySQL: genera valores nuevos para
  cada entorno con los comandos anteriores.
- `STRIPE_KEY` y `STRIPE_SECRET`: son opcionales para iniciar la aplicación,
  pero necesarias para probar pagos. Obtén claves de prueba desde tu cuenta de
  Stripe y guárdalas únicamente en `.env`.
- `GITHUB_TOKEN`: opcional; el frontend lo usa para aumentar el límite de
  consultas a la API de GitHub.

## Decisiones de las imágenes

- **Frontend:** el Dockerfile usa etapas separadas de dependencias, build y
  ejecución. `npm ci` aprovecha la caché del lockfile; Next.js genera una salida
  `standalone` y la imagen final contiene solo el servidor y los assets
  requeridos. El proceso se ejecuta como usuario sin privilegios.
- **Backend:** Composer instala dependencias de producción en una etapa
  independiente. La imagen PHP 8.2 Alpine instala las extensiones necesarias,
  elimina las dependencias de compilación y sirve Laravel con Nginx y PHP-FPM.
  `.dockerignore` evita copiar dependencias locales, pruebas y `.env`.
- **Base de datos:** usa la imagen oficial `mysql:8.0`, variables de entorno y
  un volumen nombrado. El puerto 3306 no se publica en el host.
- **Compose:** redes separadas limitan el acceso entre servicios; los
  healthchecks ordenan el inicio de MySQL, las migraciones, la API y el
  frontend.

Para detener los contenedores sin borrar la base de datos:

```bash
docker compose down
```

`docker compose down -v` también elimina el volumen MySQL y todos sus datos.
