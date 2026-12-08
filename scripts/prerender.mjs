// Pré-renderização: depois do `vite build`, grava o HTML pronto de cada página em dist/.
// O conteúdo (título, botões, textos e o CSS) chega no HTML e aparece antes do JavaScript;
// no navegador, o React só "hidrata" o que já está lá (ver src/main.jsx).
import { readFile, writeFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = resolve('dist');
const ssr = resolve('dist-ssr');
const { render, rotas } = await import(pathToFileURL(resolve(ssr, 'entry-server.js')).href);
const modelo = await readFile(resolve(dist, 'index.html'), 'utf8');

const metas = {
  '/politica-de-privacidade': {
    titulo: 'Política de Privacidade | Vanessa de Campos Francisco',
    descricao: 'Como o site da psicóloga Vanessa Campos trata dados pessoais, cookies, Google Ads e Google Tag Manager, e como falar com a responsável pelos dados.',
  },
};

for (const rota of rotas) {
  let html = modelo.replace('<div id="root"></div>', `<div id="root">${render(rota)}</div>`);
  if (!html.includes('<div id="root"><')) throw new Error(`Não achei <div id="root"> para ${rota}`);
  const meta = metas[rota];
  if (meta) {
    html = html
      .replace(/<title>[^<]*<\/title>/, `<title>${meta.titulo}</title>`)
      .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${meta.descricao}$2`);
  }
  // /politica-de-privacidade vira politica-de-privacidade.html (arquivo, não pasta: assim o
  // Apache não redireciona para a versão com "/" no fim; o .htaccess entrega o arquivo)
  const arquivo = rota === '/' ? 'index.html' : `${rota.slice(1)}.html`;
  await writeFile(resolve(dist, arquivo), html);
  console.log(`pré-renderizado: ${rota} (${Math.round(html.length / 1024)} KB)`);
}

await rm(ssr, { recursive: true, force: true });
