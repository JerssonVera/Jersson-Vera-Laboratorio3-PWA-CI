// Service Worker personalizado - Laboratorio PWA
console.log('[SW] Archivo custom-sw.js cargado');

// Evento install: se ejecuta cuando el Service Worker se instala
self.addEventListener('install', (event) => {
  console.log('[SW] Evento install: instalando Service Worker');
  self.skipWaiting();
});

// Evento activate: se ejecuta cuando el Service Worker toma control
self.addEventListener('activate', (event) => {
  console.log('[SW] Evento activate: Service Worker activado y tomando control');
  event.waitUntil(clients.claim());
});

// Evento fetch: se ejecuta cada vez que la app solicita un recurso
self.addEventListener('fetch', (event) => {
  console.log('[SW] Evento fetch: solicitando recurso ->', event.request.url);
});

// Evento message: permite recibir mensajes desde la aplicación
self.addEventListener('message', (event) => {
  console.log('[SW] Evento message: mensaje recibido ->', event.data);
});

// Importar el Service Worker generado por Angular
importScripts('./ngsw-worker.js');