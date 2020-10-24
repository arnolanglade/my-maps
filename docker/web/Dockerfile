#
# Intermediate image to build the app for production
#
FROM node:lts as builder

WORKDIR /srv/my-map

COPY ./front .
RUN yarn install --frozen-lockfile && yarn react-scripts build

#
# Image used for production
#
FROM nginx:1.17 as prod

COPY docker/web/nginx.conf /etc/nginx/
RUN rm -rf /usr/share/nginx/html/*
COPY --from=builder /srv/my-map/build /usr/share/nginx/html

CMD ["nginx", "-g", "daemon off;"]
