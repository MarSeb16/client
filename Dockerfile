# Imagen base ligera de Node.js
FROM node:18-alpine

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias (solo producción)
RUN npm install --production

# Copiar todo el proyecto
COPY . .

# Puerto que exponemos
ENV PORT=3006
EXPOSE 3006

# Comando para iniciar la app
CMD ["node", "server.js"]
