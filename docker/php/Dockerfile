#
# This first image will be use as a base for production and development images
#
FROM debian:buster-slim AS base

ARG DEV_UID=1000
ARG DEV_GID=1000

ENV PHP_CONF_DATE_TIMEZONE=UTC \
    PHP_CONF_MAX_EXECUTION_TIME=60 \
    PHP_CONF_MEMORY_LIMIT=512M \
    PHP_CONF_OPCACHE_VALIDATE_TIMESTAMP=0 \
    PHP_CONF_MAX_INPUT_VARS=1000 \
    PHP_CONF_UPLOAD_LIMIT=40M \
    PHP_CONF_MAX_POST_SIZE=40M \
    XDEBUG=0

COPY docker/php/sury_org_php.gpg /etc/apt/trusted.gpg.d/sury_org_php.gpg

RUN echo 'APT::Install-Recommends "0" ; APT::Install-Suggests "0" ;' > /etc/apt/apt.conf.d/01-no-recommended && \
    echo 'path-exclude=/usr/share/man/*' > /etc/dpkg/dpkg.cfg.d/path_exclusions && \
    echo 'path-exclude=/usr/share/doc/*' >> /etc/dpkg/dpkg.cfg.d/path_exclusions && \
    apt-get update && \
    apt-get --yes install apt-transport-https ca-certificates && \
    echo "deb https://packages.sury.org/php/ buster main" > /etc/apt/sources.list.d/php-packages-sury-org.list && \
    apt-get update && \
    apt-get --yes install \
        ghostscript \
        php7.4-fpm \
        php7.4-cli \
        php7.4-imagick \
        php7.4-intl \
        php7.4-mbstring \
        php7.4-opcache \
        php7.4-pgsql \
        php7.4-curl \
        php7.4-xml \
        php7.4-zip && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/* && \
    ln -s /usr/sbin/php-fpm7.4 /usr/local/sbin/php-fpm && \
    mkdir -p /run/php

COPY docker/php/my-map.ini /etc/php/7.4/cli/conf.d/99-my-map.ini
COPY docker/php/my-map.ini /etc/php/7.4/fpm/conf.d/99-my-map.ini
COPY docker/php/fpm.conf /etc/php/7.4/fpm/php-fpm.conf

RUN usermod --uid ${DEV_UID} www-data && groupmod --gid ${DEV_GID} www-data && \
    mkdir -p /srv/my-map/var && \
    chown -R www-data:www-data /srv/my-map \
    && usermod -d /srv/my-map www-data

#
# Image used for development
#
FROM base AS dev

ENV PHP_CONF_OPCACHE_VALIDATE_TIMESTAMP=1

RUN apt-get update && \
    apt-get --yes install git \
        unzip \
        php7.4-xdebug && \
    phpdismod xdebug && \
    mkdir /etc/php/7.4/enable-xdebug && \
    ln -s /etc/php/7.4/mods-available/xdebug.ini /etc/php/7.4/enable-xdebug/xdebug.ini && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

COPY docker/php/xdebug.ini /etc/php/7.4/cli/conf.d/99-my-map-xdebug.ini
COPY docker/php/xdebug.ini /etc/php/7.4/fpm/conf.d/99-my-map-xdebug.ini

COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer
RUN chmod +x /usr/local/bin/composer

# Make XDEBUG activable at container start
COPY docker/php/docker-php-entrypoint /usr/local/bin/
RUN chmod +x /usr/local/bin/docker-php-entrypoint

ENTRYPOINT ["/usr/local/bin/docker-php-entrypoint"]

VOLUME /srv/my-map

#
# Intermediate image to install the app for production
#
FROM dev AS builder

USER www-data

WORKDIR /srv/my-map/

COPY bin bin
COPY config config
COPY public public
COPY src src
COPY templates templates
COPY composer.json .env ./

ENV APP_ENV=prod

RUN php -d 'memory_limit=3G' /usr/local/bin/composer install \
    --no-scripts \
    --no-interaction \
    --no-ansi \
    --no-dev \
    --prefer-dist \
    --optimize-autoloader && \
    /usr/local/bin/composer dump-env prod

#
# Image used for production
#
FROM base AS prod

ENV APP_ENV=prod \
    PHP_CONF_OPCACHE_VALIDATE_TIMESTAMP=0

WORKDIR /srv/my-map/
# Copy the application with its dependencies
COPY --from=builder --chown=www-data:www-data /srv/my-map/bin bin
COPY --from=builder --chown=www-data:www-data /srv/my-map/config config
COPY --from=builder --chown=www-data:www-data /srv/my-map/public public
COPY --from=builder --chown=www-data:www-data /srv/my-map/src src
COPY --from=builder --chown=www-data:www-data /srv/my-map/vendor vendor
COPY --from=builder --chown=www-data:www-data /srv/my-map/templates templates
COPY --from=builder --chown=www-data:www-data /srv/my-map/.env.local.php .
COPY --from=builder --chown=www-data:www-data /srv/my-map/.env .

USER www-data
# Prepare the application
RUN rm -rf var/cache && bin/console cache:warmup

# Keep root to start php-fpm (and use www-data)
USER root
CMD ["php-fpm", "--nodaemonize"]
