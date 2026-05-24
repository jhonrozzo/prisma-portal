# Stage 1: Build environment
FROM node:20-alpine AS build

WORKDIR /app

# Instalar dependencias primero para cachear la capa
COPY package*.json ./
RUN npm ci

# Copiar el código fuente y compilar
COPY . .
RUN npm run build

# Stage 2: Production environment (nginx for static files)
FROM nginx:alpine

# Copiar los archivos compilados al directorio de Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Copiar archivo de configuración personalizado de nginx si es necesario
# COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
