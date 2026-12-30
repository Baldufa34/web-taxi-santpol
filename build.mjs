import * as esbuild from 'esbuild';
import { render } from './.prerender.mjs';
import fs from 'node:fs/promises';
const localBusiness={
  "@context":"https://schema.org",
  "@type":"LocalBusiness",
  name:"Taxi Comas",
  description:"Servei de taxi a Sant Pol de Mar, el Maresme, aeroports i llarga distància.",
  telephone:["+34629329640","+34647863585"],
  email:"taxisp@hotmail.es",
  address:{"@type":"PostalAddress",streetAddress:"Plaça de l’Estació, s/n",addressLocality:"Sant Pol de Mar",postalCode:"08395",addressRegion:"Barcelona",addressCountry:"ES"},
  openingHours:"Mo-Su 00:00-23:59",
  founder:"Daniel Comas Ferriol",
  foundingDate:"1979",
  url:"https://taxisantpol.es/",
  areaServed:["Sant Pol de Mar","Maresme","Catalunya","España"]
};
await esbuild.build({entryPoints:['src/main.tsx'],bundle:true,minify:true,format:'esm',target:['es2020'],outdir:'assets',entryNames:'site',legalComments:'eof',define:{'process.env.NODE_ENV':'"production"'}});
const html=`<!doctype html>
<html lang="ca">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#122b3d">
  <meta name="description" content="Taxi oficial de Sant Pol de Mar. Taxi Comas, 24 hores els 365 dies de l’any. Trasllats a aeroports, trajectes locals i de llarga distància. Reserva al 629 32 96 40.">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Taxi Comas | Taxi a Sant Pol de Mar 24 h">
  <meta property="og:description" content="El teu taxi al Maresme. Trajectes locals i trasllats a aeroports. Empresa familiar des de 1979.">
  <meta property="og:image" content="./assets/taxi-costa-maresme.webp">
  <title>Taxi Comas | Taxi a Sant Pol de Mar 24 h</title>
  <link rel="icon" type="image/png" href="./assets/logo-original.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="./assets/site.css">
  <script type="application/ld+json">${JSON.stringify(localBusiness)}</script>
</head>
<body><div id="root">${render()}</div><script type="module" src="./assets/site.js"></script></body>
</html>`;
await fs.writeFile('index.html',html);
await fs.unlink('.prerender.mjs');
await fs.rm('public',{recursive:true,force:true});
await fs.mkdir('public',{recursive:true});
await fs.copyFile('index.html','public/index.html');
await fs.cp('assets','public/assets',{recursive:true});
console.log('Web estática compilada correctamente en public/');
