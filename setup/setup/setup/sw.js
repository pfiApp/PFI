// Setup Central PFI · service worker mínimo: permite instalarlo como programa.
// No guarda datos en el PC: siempre pide la versión más nueva al servidor.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => { if (e.request.method === 'GET' && e.request.mode === 'navigate') e.respondWith(fetch(e.request, { cache: 'no-store' })); });
