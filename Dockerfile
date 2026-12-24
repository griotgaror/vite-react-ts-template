From oven/bun:1 AS build
LABEL stage=build-stage

WORKDIR /frontend

COPY src src
COPY app.config.ts .
COPY babel.config.js .
COPY bun.lockb bun.lockb
COPY index.html .
COPY package.json .
COPY tsconfig.json .
COPY vite.config.mts .
COPY vite.dev.config.ts .
COPY vite.prod.config.ts .
COPY vite.plugin.fonts.ts ./

RUN bun i

ARG BUILD_COMMAND
RUN ${BUILD_COMMAND}

FROM nginx:1.25.2-alpine

RUN rm -rf etc/nginx/nginx.conf
COPY nginx.conf etc/nginx/nginx.conf

RUN rm -rf /usr/share/nginx/html/*
COPY --from=build /frontend/build /usr/share/nginx/html/
