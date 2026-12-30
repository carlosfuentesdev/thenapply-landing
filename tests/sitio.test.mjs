/**
 * Comprobaciones de la web publicada. Sin dependencias: `npm test`.
 *
 * Cubren lo que ya ha fallado alguna vez: enlaces y anclas rotos, restos de la
 * antigua venta de claves, notas internas visibles en el HTML y páginas sin
 * datos para la vista previa al compartir.
 */
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const leer = (ruta) => readFileSync(join(raiz, ruta), 'utf8');

const PAGINAS = {
  '/': 'index.html',
  '/web-to-markdown/': 'web-to-markdown/index.html',
  '/about/': 'about/index.html',
  '/acerca-de/': 'acerca-de/index.html',
  '/legal/': 'legal/index.html',
  '/aviso-legal/': 'aviso-legal/index.html',
  '/404.html': '404.html',
};

const ids = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const css = leer('css/site.css');

for (const [ruta, fichero] of Object.entries(PAGINAS)) {
  const html = leer(fichero);

  describe(ruta, () => {
    it('no conserva restos de la venta de claves', () => {
      assert.doesNotMatch(html, /polar|€|merchant of record|pricing|get an api key|workers\.dev/i);
    });

    it('usa el correo acordado', () => {
      const correos = html.match(/[\w.+-]+@[\w-]+\.(?:com|dev)/g) ?? [];
      assert.ok(correos.length > 0);
      assert.deepEqual([...new Set(correos)], ['carlosfu.03@gmail.com']);
    });

    it('sus enlaces y recursos internos existen', () => {
      for (const [, destino] of html.matchAll(/(?:href|src)="([/#][^"]*)"/g)) {
        const [camino, ancla] = destino.split('#');
        const otra = camino === '' ? fichero : (PAGINAS[camino] ?? camino.slice(1));
        assert.ok(existsSync(join(raiz, otra)), `no existe ${destino}`);
        if (ancla) assert.ok(ids(leer(otra)).has(ancla), `ancla rota: ${destino}`);
      }
    });

    it('tiene título, descripción, vista previa y un solo h1', () => {
      for (const patron of [
        /<title>[^<]+<\/title>/,
        /<meta name="description" content="[^"]+">/,
        /<meta property="og:title" content="[^"]+">/,
        /<meta property="og:image" content="https:\/\/thenapply\.dev\/og-image\.png">/,
      ]) {
        assert.match(html, patron);
      }
      assert.equal(html.match(/<h1[\s>]/g).length, 1);
    });

    it('no publica notas internas ni código que la CSP bloquearía', () => {
      const comentarios = (html.match(/<!--[\s\S]*?-->/g) ?? []).filter(
        (c) => !/^<!--\/?email_off-->$/.test(c),
      );
      assert.deepEqual(comentarios, []);
      assert.doesNotMatch(html, /<style|\sstyle="|\son\w+="|<script(?![^>]*\ssrc="\/)/);
      assert.doesNotMatch(html, /(?:src|rel="stylesheet" href)="https?:/);
    });

    it('protege de Cloudflare todo lo que parece un correo', () => {
      // Cloudflare cambia por «[email protected]» cualquier texto así, también «paquete@v0.1.1».
      const sinProteger = html.replace(/<!--email_off-->[\s\S]*?<!--\/email_off-->/g, '');
      assert.doesNotMatch(sinProteger, /[\w.+-]+@[\w-]+\.\w/);
    });

    it('sus clases propias están en la hoja compilada', () => {
      // Si falla, falta ejecutar `npm run build:css`.
      const sinEjemplos = html.replace(/<pre[^>]*>[\s\S]*?<\/pre>/g, '');
      const clases = [...sinEjemplos.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/));
      for (const clase of new Set(clases)) {
        const escapada = clase.replace(/[^\w-]/g, (c) => `\\${c}`);
        assert.ok(css.includes(`.${escapada}`), `falta la clase ${clase}`);
      }
    });
  });
}

describe('sitio', () => {
  it('las direcciones antiguas redirigen a páginas que existen', () => {
    const reglas = leer('_redirects').trim().split('\n').map((l) => l.trim().split(/\s+/));
    const origenes = reglas.map(([origen]) => origen);
    for (const antigua of ['/terms', '/terms/*', '/terminos', '/terminos/*', '/web-to-markdown/status']) {
      assert.ok(origenes.includes(antigua), `falta la redirección de ${antigua}`);
    }
    for (const [, destino] of reglas) assert.ok(PAGINAS[destino.split('#')[0]], destino);
  });

  it('el mapa del sitio contiene todas las páginas menos la 404', () => {
    const urls = [...leer('sitemap.xml').matchAll(/<loc>https:\/\/thenapply\.dev([^<]+)</g)].map((m) => m[1]);
    assert.deepEqual(urls.sort(), Object.keys(PAGINAS).filter((p) => p !== '/404.html').sort());
  });
});
