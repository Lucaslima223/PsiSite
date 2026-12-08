import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Privacidade from './Privacidade.jsx'
import { ROTA_PRIVACIDADE } from './dados.js'
import './index.css'

// Duas páginas só: a Política de Privacidade usa o mesmo index.html (com GTM, consentimento
// e WhatsApp). No servidor, o .htaccess entrega o index.html para esse endereço.
const caminho = window.location.pathname.replace(/\/+$/, '') || '/'
const Pagina = caminho === ROTA_PRIVACIDADE ? Privacidade : App

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Pagina />
  </StrictMode>,
)
