# syntax=docker/dockerfile:1

# ============================================================================
# UTAMU Tech Clubs Hub - Multi-stage container image
#
# Stage 1 (build):  compiles the React + TypeScript + Vite frontend into the
#                   static "dist/" folder using Node.js.
# Stage 2 (runtime): serves those static files with nginx. The Node.js runtime
#                    and the dev dependencies are discarded, so the image that
#                    actually ships contains only nginx and the compiled site.
#
# The application is entirely static (there is no server-side code and no
# runtime API key), which makes this pattern a very good fit: no secrets have
# to be injected at container start-up.
# ============================================================================


# ----------------------------------------------------------------------------
# STAGE 1 - Build the frontend
# ----------------------------------------------------------------------------
FROM node:22-alpine AS build

WORKDIR /app

# Copy only the dependency manifests first. Docker caches this layer, so
# editing application source code does not force a full re-install of
# node_modules on the next build.
COPY package.json package-lock.json ./

# `npm ci` installs the exact versions pinned in package-lock.json, which
# makes the image build reproducible on any machine or CI runner.
# Dev dependencies are needed here because Vite and Tailwind ship as build-time
# tools.
RUN npm ci

# Copy the application source, then compile it.
COPY index.html ./
COPY tsconfig.json ./
COPY vite.config.ts ./
COPY src ./src

# `vite build` emits static assets into dist/
RUN npm run build


# ----------------------------------------------------------------------------
# STAGE 2 - Serve the compiled site with nginx
# ----------------------------------------------------------------------------
FROM nginx:1.27-alpine AS runtime

# Replace the stock configuration with our own so that we control the
# document root, SPA fallback behaviour, caching and compression.
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the compiled frontend from the build stage only.
COPY --from=build /app/dist /usr/share/nginx/html

# nginx listens on port 80 inside the container. This is the port the ECS task
# definition and the load balancer target group will target.
EXPOSE 80

# Lets ECS / the load balancer confirm the container is actually serving
# traffic, rather than merely that the process is alive.
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz > /dev/null || exit 1

# Run nginx in the foreground so that the container stays alive and Docker /
# ECS can supervise it. Without this, nginx would fork into the background and
# the container would exit immediately.
CMD ["nginx", "-g", "daemon off;"]