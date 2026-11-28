# ==========================================
# Etapa 1: Construcción de dependencias Composer
# ==========================================
FROM composer:2 AS vendor_builder
WORKDIR /app

# Copiar manifiestos primero para aprovechar caché de capas
COPY composer.json composer.lock ./

RUN composer install \
    --no-dev \
    --no-interaction \
    --no-plugins \
    --no-scripts \
    --prefer-dist \
    --optimize-autoloader

# ==========================================
# Etapa 2: Imagen final de Producción (PHP-FPM + Nginx)
# ==========================================
FROM php:8.2-fpm-alpine AS production

WORKDIR /var/www/html

# Instalar Nginx, Supervisor y extensiones PHP requeridas
RUN apk add --no-cache \
    nginx \
    supervisor \
    oniguruma-dev \
    libxml2-dev \
    openssl-dev \
    curl \
    && docker-php-ext-install -j$(nproc) \
        pdo_mysql \
        mbstring \
        xml \
        ctype \
        tokenizer \
        opcache \
    && rm -rf /var/cache/apk/* /tmp/*

# Configuración de OPcache para producción
RUN { \
    echo 'opcache.memory_consumption=128'; \
    echo 'opcache.interned_strings_buffer=8'; \
    echo 'opcache.max_accelerated_files=4000'; \
    echo 'opcache.revalidate_freq=2'; \
    echo 'opcache.fast_shutdown=1'; \
    echo 'opcache.enable_cli=1'; \
} > /usr/local/etc/php/conf.d/opcache-recommended.ini

# Copiar configuración de Nginx y Supervisor
COPY docker/nginx.conf /etc/nginx/nginx.conf
COPY docker/supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# Copiar código fuente de Laravel y únicamente vendor/ desde Etapa 1
COPY --chown=www-data:www-data . .
COPY --from=vendor_builder --chown=www-data:www-data /app/vendor ./vendor

# Crear directorios necesarios y asignar permisos a www-data
RUN mkdir -p storage/framework/{sessions,views,cache} storage/logs storage/api-docs bootstrap/cache \
    /run/nginx /var/log/nginx && \
    chown -R www-data:www-data storage bootstrap/cache && \
    chmod -R 775 storage bootstrap/cache

EXPOSE 8000

CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]