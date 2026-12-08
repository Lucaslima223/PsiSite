import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import Privacidade from './Privacidade.jsx'
import { ROTA_PRIVACIDADE } from './dados.js'

// Duas páginas só: a Política de Privacidade usa o mesmo index.html (com GTM, consentimento
// e WhatsApp). No servidor, o .htaccess entrega o HTML pré-gerado de cada endereço.
const caminho = window.location.pathname.replace(/\/+$/, '') || '/'
const Pagina = caminho === ROTA_PRIVACIDADE ? Privacidade : App
const pagina = (
  <StrictMode>
    <Pagina />
  </StrictMode>
)

// No site publicado o HTML já vem pronto (pré-renderizado no build): o React só "assume"
// o que está na tela. No `npm run dev` a página é montada do zero.
const raiz = document.getElementById('root')
if (raiz.hasChildNodes()) hydrateRoot(raiz, pagina)
else createRoot(raiz).render(pagina)
