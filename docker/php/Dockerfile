#
# This first image will be use as a base for production and development images
#
FROM debian:buster-slim AS base

ARG USER_ID=1000
ARG GROUP_ID=1000

ENV PHP_CONF_DATE_TIMEZONE=UTC \
    PHP_CONF_MAX_EXECUTION_TIME=60 \
    PHP_CONF_MEMORY_LIMIT=512M \
    PHP_CONF_OPCACHE_VALIDATE_TIMESTAMP=0 \
    PHP_CONF_MAX_INPUT_VARS=1000 \
    PHP_CONF_UPLOAD_LIMIT=40M \
    PHP_CONF_MAX_POST_SIZE=40M

COPY docker/php/sury_org_php.gpg /etc/apt/trusted.gpg.d/sury_org_php.gpg

RUN echo 'APT::Install-Recommends "0" ; APT::Install-Suggests "0" ;' > /etc/apt/apt.conf.d/01-no-recommended && \
    echo 'path-exclude=/usr/share/man/*' > /etc/dpkg/dpkg.cfg.d/path_exclusions && \
    echo 'path-exclude=/usr/share/doc/*' >> /etc/dpkg/dpkg.cfg.d/path_exclusions && \
    apt-get update && \
    apt-get --yes install apt-transport-https ca-certificates curl wget &&\
    wget -O /etc/apt/trusted.gpg.d/php.gpg https://packages.sury.org/php/apt.gpg &&\
    sh -c 'echo "deb https://packages.sury.org/php/ buster main" > /etc/apt/sources.list.d/php.list' &&\
    apt-get update && \
    apt-get --yes install \
        php8.0-fpm \
        php8.0-cli \
        php8.0-imagick \
        php8.0-intl \
        php8.0-mbstring \
        php8.0-opcache \
        php8.0-pgsql \
        php8.0-curl \
        php8.0-xml \
        php8.0-zip && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/* && \
    ln -s /usr/sbin/php-fpm8.0 /usr/local/sbin/php-fpm && \
    mkdir -p /run/php

COPY docker/php/my-maps.ini /etc/php/8.0/cli/conf.d/99-my-maps.ini
COPY docker/php/my-maps.ini /etc/php/8.0/fpm/conf.d/99-my-maps.ini
COPY docker/php/fpm.conf /etc/php/8.0/fpm/php-fpm.conf

RUN usermod --uid ${USER_ID} www-data && groupmod --gid ${GROUP_ID} www-data && \
    mkdir -p /srv/my-maps/var/cache && \
    mkdir -p /srv/my-maps/var/media && \
    chown -R www-data:www-data /srv/my-maps \
    && usermod -d /srv/my-maps www-data

#
# Image used for development
#
FROM base AS dev

ENV PHP_CONF_OPCACHE_VALIDATE_TIMESTAMP=1

RUN apt-get update && \
    apt-get --yes install git \
        unzip \
        php8.0-xdebug && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/* \
    mkdir /home/.composer

COPY docker/php/xdebug.ini /etc/php/8.0/cli/conf.d/99-my-maps-xdebug.ini
COPY docker/php/xdebug.ini /etc/php/8.0/fpm/conf.d/99-my-maps-xdebug.ini

COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer
RUN chmod +x /usr/local/bin/composer

VOLUME /srv/my-maps

#
# Intermediate image to install the app for production
#
FROM dev AS builder

ENV APP_ENV=prod

WORKDIR /srv/my-maps

COPY api/bin bin
COPY api/config config
COPY api/public public
COPY api/src src
COPY api/translations translations
COPY api/emails emails
COPY api/composer.json .
COPY api/composer.lock .
COPY api/symfony.lock .

RUN composer install \
    --no-scripts \
    --no-interaction \
    --no-ansi \
    --no-dev \
    --prefer-dist \
    --optimize-autoloader

#
# Image used for production
#
FROM base AS prod

ENV APP_ENV=prod \
    PHP_CONF_OPCACHE_VALIDATE_TIMESTAMP=0 \
    APP_SECRET=default \
    KDRIVE_ID=default \
    KDRIVE_LOGIN=default \
    KDRIVE_PASSWORD=default \
    APP_DEBUG=0

WORKDIR /srv/my-maps/

# Copy the application with its dependencies
COPY --from=builder --chown=www-data:www-data /srv/my-maps/bin bin
COPY --from=builder --chown=www-data:www-data /srv/my-maps/config config
COPY --from=builder --chown=www-data:www-data /srv/my-maps/public public
COPY --from=builder --chown=www-data:www-data /srv/my-maps/src src
COPY --from=builder --chown=www-data:www-data /srv/my-maps/emails emails
COPY --from=builder --chown=www-data:www-data /srv/my-maps/translations translations
COPY --from=builder --chown=www-data:www-data /srv/my-maps/vendor vendor

USER www-data
# Prepare the application
RUN rm -rf var/cache && bin/console cache:warmup

# Keep root to start php-fpm (and use www-data)
USER root
CMD ["php-fpm", "--nodaemonize"]
