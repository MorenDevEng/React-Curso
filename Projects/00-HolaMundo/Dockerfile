# 1. Imagen base
FROM node:alpine

# 2. Directorio de trabajo
WORKDIR /app

# 3. Instalar dependencias (se hace en el build para ganar velocidad)
COPY package*.json ./
RUN npm install

# 4. Copiar el resto del código
COPY . .

# 5. Exponer el puerto de Vite (5173 por defecto)
EXPOSE 5173

# 6. EJECUCIÓN: Esto solo corre cuando haces "docker run"
# Usamos --host para que Vite acepte conexiones externas al contenedor
CMD ["npm", "run", "dev", "--", "--host"]