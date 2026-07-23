# Imagen base ligera de nginx para servir contenido estático
FROM nginx:alpine

# Copiamos el contenido del build de Angular a la carpeta que sirve nginx
COPY dist/laboratorio-pwa/browser /usr/share/nginx/html

# Puerto que expone el contenedor
EXPOSE 80