FROM php:8.2-fpm

# Instalamos dependencias del sistema y extensiones de PHP necesarias
RUN apt-get update && apt-get install -y \
    zip \
    unzip \
    git \
    curl \
    && docker-php-ext-install pdo_mysql

# Copiamos Composer directamente desde su imagen oficial
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Crear el grupo y usuario www-data si no existe
RUN groupadd -g 82 www-data || true && \
    useradd -u 82 -g www-data -s /bin/bash -m www-data || true

WORKDIR /var/www/html