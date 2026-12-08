// Usado só no build: gera o HTML pronto das páginas (ver scripts/prerender.mjs).
// Assim o título, os botões e o CSS já chegam no HTML, antes do JavaScript.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import Privacidade from './Privacidade.jsx';
import { ROTA_PRIVACIDADE } from './dados.js';

export const rotas = ['/', ROTA_PRIVACIDADE];

export function render(rota) {
  const Pagina = rota === ROTA_PRIVACIDADE ? Privacidade : App;
  return renderToString(
    <StrictMode>
      <Pagina />
    </StrictMode>
  );
}
