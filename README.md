# Curiosidades Cache — sitio web

Sitio estático (HTML + CSS + JavaScript). No carga scripts ni fuentes de terceros; WhatsApp solo se abre cuando la persona decide cotizar.

## Cómo abrirlo en VS Code
1. Abre esta carpeta con *File > Open Folder*.
2. Instala la extensión **Live Server** (Ritwick Dey).
3. Clic derecho en `index.html` > **Open with Live Server**.

## Qué editar
- **Número de WhatsApp:** `main.js`, variable `WHATSAPP`. Formato: código de país y número, solo dígitos. Actualiza también los enlaces y el teléfono estructurado en `index.html` si cambia.
- **Servicios:** `main.js`, lista dentro de `// Servicios`.
- **Textos y secciones:** `index.html`.
- **Colores y tipografía:** `styles.css`, bloque `:root` al inicio.
- **Fondo animado:** `network.js` (cantidad de nodos, distancia de reacción `R`, colores).

## Publicarlo
Sube juntos `index.html`, `styles.css`, `main.js`, `network.js` y `favicon.svg` a Netlify, Vercel, GitHub Pages o a tu hosting. El ZIP de distribución incluye esos archivos. El sitio no integra analítica, recopilación remota ni envío automático de formularios. Al pulsar el botón, los datos del formulario se comparten con WhatsApp en el mensaje precargado; la persona puede revisarlo antes de enviarlo al negocio.

## Para seguir mejorándolo
Añade fotos propias de instalaciones y reseñas autorizadas de clientes cuando estén disponibles. No se muestran testimonios ni cifras sin verificar.
