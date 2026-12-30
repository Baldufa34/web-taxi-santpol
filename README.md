# Taxi Comas · Sant Pol de Mar

Rediseño de la web informativa del servicio oficial de taxi de Sant Pol de Mar, en catalán, castellano e inglés. Incluye contactos, servicios, historia y una solicitud de presupuesto que abre WhatsApp; no confirma reservas automáticamente ni utiliza una base de datos.

## Desarrollo y despliegue

- `npm ci` y `npm run build` generan `index.html`, `assets/site.js`, `assets/site.css` y la carpeta de despliegue `public/`.
- GitHub Pages puede servir la raíz del repositorio. Vercel usa `vercel.json` para ejecutar la compilación y servir `public/`.
- La página no modifica por sí misma la web original del negocio.

## Fuentes de contenido e imágenes

- [Web original de Taxi Comas](https://taxisantpol.es/): datos de contacto, horarios, servicios, vehículos, historia, logotipo y fotografía histórica.
- La foto de portada es una imagen editorial generada por IA, identificada como ilustrativa; no representa la flota real de Taxi Comas.
- Los vehículos se muestran según los modelos descritos en el sitio original. Disponibilidad y presupuesto deben consultarse con el servicio.
