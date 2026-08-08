# TropiExplore — prototipos de diseño

Prototipos públicos para la propuesta de rediseño de TropiExplore (La Fortuna, Costa Rica).

**Este repositorio contiene únicamente los prototipos.** La investigación, la evidencia, el registro de hallazgos y los documentos comerciales se mantienen fuera del repositorio.

## Tres direcciones

Cada una es una decisión de negocio distinta, no una variación estética. Las tres usan copy, precios e imágenes reales, y cada una incluye **portada** y **ficha de reserva**.

| | Dirección | La apuesta |
|---|---|---|
| A | **Terreno** | El visitante no reserva porque no sabe si *puede* hacerlo. La dificultad manda la página. |
| B | **Expediente** | Con 21 tours el bloqueo es elegir. Ficha técnica y tabla comparativa por encima de la fotografía. |
| C | **Confirmación** | Ya quiere ir; no sabe que puede reservar y pagar ahora. La disponibilidad ocupa el hero. |

La **dirección C** está desarrollada además con el **catálogo completo de los 21 tours**, con filtros por esfuerzo, duración y tipo.

## Estructura

```
prototype/
├── index.html              índice comparador de las tres direcciones
├── assets/                 imágenes y tipografías auto-hospedadas
├── a-terreno/              index.html (portada) · tour.html (ficha)
├── b-expediente/           index.html (portada) · tour.html (ficha)
└── c-confirmacion/         index.html · tours.html (catálogo) · tour.html
```

## Compilar

```bash
npm run build:pages   # prototype/ → dist/
```

El despliegue a GitHub Pages es automático desde `main` mediante GitHub Actions.

## Qué protege la compilación

`scripts/build-pages.mjs` **se niega a compilar** si en los archivos publicables aparece:

- el dominio de producción o rutas a `wp-content/uploads`
- enlaces `mailto:`, `tel:` o de WhatsApp reales
- direcciones de correo, teléfonos o perfiles sociales
- etiquetas de analítica
- nombres de clientes identificables

Las citas de los testimonios se conservan porque demuestran el diseño; la atribución se generaliza a *"Verified traveller"*, ya que republicar personas identificables en un dominio de terceros es un acto distinto a que el cliente las publique en su propio sitio.

Además, cada página publicada debe declarar `noindex, nofollow` y no puede llevar `canonical`, `og:url` ni JSON-LD: son prototipos, no deben competir con el sitio real en buscadores.

## Aviso

Prototipos para evaluación. **No son páginas de reserva reales** y no procesan pagos.
