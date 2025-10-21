# 1️⃣ Etapa de construcción: crear los archivos estáticos
FROM node:18 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build   # Genera la carpeta /dist

# 2️⃣ Etapa de producción: servir con Nginx
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
