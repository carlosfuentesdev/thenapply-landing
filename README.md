# Then Apply: la web

Código de [thenapply.dev](https://thenapply.dev), la web de mi proyecto personal
de herramientas de código abierto. HTML estático, sin framework ni backend, en
Cloudflare Pages.

Los paquetes tienen su propio repositorio:
[web-to-markdown](https://github.com/carlosfuentesdev/web-to-markdown),
[mcp-shield-proxy](https://github.com/carlosfuentesdev/mcp-shield-proxy),
[openapi-to-mcp](https://github.com/carlosfuentesdev/openapi-to-mcp),
[mcp-auth-kit](https://github.com/carlosfuentesdev/mcp-auth-kit),
[spanish-pii](https://github.com/carlosfuentesdev/spanish-pii) y
[pgpreview](https://github.com/carlosfuentesdev/pgpreview).

## Estructura

| Ruta | Contenido |
| --- | --- |
| `index.html` | Portada, con los seis paquetes y ejemplos |
| `web-to-markdown/` | Detalle de web-to-markdown |
| `about/`, `acerca-de/` | Quién está detrás, en inglés y español |
| `legal/`, `aviso-legal/` | Aviso legal y privacidad, en inglés y español |
| `estilos/site.css` | Fuente de los estilos (Tailwind 3) |
| `css/site.css` | Estilos compilados, los que se publican |
| `js/site.js` | Pestañas de los ejemplos |
| `fonts/` | Inter y JetBrains Mono, con sus licencias |
| `_headers`, `_redirects` | Cabeceras de seguridad y redirecciones |

## Trabajar en la web

El HTML se edita a mano. Para verla en local sirve cualquier servidor estático,
por ejemplo `npx serve .`.

Si añades o quitas clases de Tailwind, vuelve a compilar los estilos e incluye
`css/site.css` en el commit:

```bash
npm run build:css
```

Antes de subir cambios:

```bash
npm test
```

Los tests no tienen dependencias. Comprueban enlaces y anclas internas, los
datos de la vista previa al compartir, las redirecciones y que el HTML respete
la política de seguridad de contenido.

Los ejemplos de la portada son salidas reales de las versiones publicadas. Si
cambia un paquete, hay que volver a ejecutarlos.

## Publicación

Cloudflare Pages publica cada cambio que llega a `main`, sin paso de
compilación: por eso el CSS compilado está en el repositorio. Las demás ramas
generan una vista previa.
