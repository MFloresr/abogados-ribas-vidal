# Ribas & Vidal: despacho de abogados

Web de un despacho de abogados hecha con Astro 7. Diseño: **el documento jurídico** (papel con margen rojo de doble línea sobre mesa gris, cláusulas numeradas en palabras, campos de formulario como líneas de firma, sello circular, burdeos y latón, Bodoni Moda y Source Serif).

## Qué incluye (23 páginas)

- **¿Qué necesito?** (`/primera-consulta/`): se elige la situación y se muestra el área, si hay prisa por un plazo legal, los documentos que llevar y el siguiente paso; el formulario de primera consulta queda con el área preseleccionada.
- **Calculadora de plazos** (`/plazos/`): impugnar un despido (20 días hábiles), reclamar salarios (un año) y el impuesto de sucesiones (seis meses). Orientativa y con aviso de que se confirme con un abogado.
- Seis áreas de práctica con ficha, honorarios orientativos «desde», equipo, notas jurídicas, contacto y textos legales.

## Publicidad y deontología

La web no promete resultados, no compara con otros despachos y no muestra testimonios. Todas las páginas informativas llevan el aviso de que no sustituyen una consulta. El formulario pide lo mínimo y advierte de que no se envíen documentos ni datos sensibles. Los textos los debe revisar el abogado responsable según las normas de su Colegio.

## Dónde está cada cosa

Áreas: `src/content/areas/`. Situaciones, plazos, equipo y preguntas: `src/content/datos/` (se regenera con `_fotos-abogados/generar.py`). Pruebas: `_herramientas/flujo-abogados.cjs`.

## Comandos

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Pasar el contenido a Sanity

Las páginas solo llaman a `src/lib/contenido.ts`. Hay que crear en Sanity un tipo de documento por cada colección de `src/content.config.ts` (con los mismos campos) y un documento único `ajustes` con los datos de `src/lib/sitio.ts`, y reescribir `contenido.ts` con consultas GROQ. Un webhook que lance un despliegue al publicar completa el circuito.

## Formularios y privacidad

Los formularios funcionan en modo demostración y validan en el navegador. Para enviarlos de verdad, define `PUBLIC_FORM_ENDPOINT` (por ejemplo, una función serverless que mande el correo). La web no usa cookies ni analítica, no carga recursos de terceros (tipografías y fotos están alojadas en la propia web) y los textos legales son plantillas que debe revisar el asesor del cliente. Las fotografías proceden de Wikimedia Commons con licencias libres; la autoría está en `/creditos/` y se sustituyen por las del cliente.
