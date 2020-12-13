#
# Intermediate image to build the app for production
#
FROM node:lts as builder

WORKDIR /srv/my-maps

COPY ./web .
RUN yarn install --network-timeout 600000 && yarn react-scripts build

#
# Image used for production
#
FROM nginx:1.17 as prod

COPY docker/web/nginx.conf /etc/nginx/
RUN rm -rf /usr/share/nginx/html/* && mkdir -p /srv/my-maps/public
COPY --from=builder /srv/my-maps/build /usr/share/nginx/html
COPY ./api/public/index.php /srv/my-maps/public/index.php

CMD ["nginx", "-g", "daemon off;"]
