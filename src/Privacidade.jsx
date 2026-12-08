import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  NOME, CRP, EMAIL, WHATSAPP_EXIBICAO, SITE, ROTA_PRIVACIDADE, waLink,
} from './dados.js';

// Atualize esta data sempre que mudar o texto da política
const ATUALIZADA_EM = '8 de dezembro de 2026';

/* Cookies e armazenamentos que o site pode usar. Se entrar uma ferramenta nova no GTM
   (Google Analytics, Meta Pixel, Hotjar…), acrescente aqui antes de publicar a tag. */
const cookies = [
  {
    nome: 'psi-consentimento',
    quem: 'Este site',
    para: 'Guardar a sua escolha (aceitar ou recusar), para não perguntar de novo a cada página.',
    duracao: '12 meses',
    tipo: 'Necessário — sempre ativo',
    obs: 'Fica no armazenamento local do seu navegador e não é enviado a ninguém.',
  },
  {
    nome: '_gcl_au',
    quem: 'Google Ads',
    para: 'Saber se uma visita veio de um anúncio e se ele trouxe um contato (conversão).',
    duracao: '90 dias',
    tipo: 'Anúncios — só se você aceitar',
  },
  {
    nome: '_ga e _ga_*',
    quem: 'Google Analytics (se estiver em uso)',
    para: 'Contar visitas e páginas vistas de forma estatística.',
    duracao: 'Até 2 anos',
    tipo: 'Medição — só se você aceitar',
  },
];

export default function Privacidade() {
  useEffect(() => {
    document.title = `Política de Privacidade | ${NOME}`;
    window.scrollTo(0, 0);
    // libera o aviso de cookies (index.html), que espera o conteúdo principal aparecer
    const t = setTimeout(() => window.dispatchEvent(new Event('psi:hero-visivel')), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="pp">
      {/* CSS sem escape: no HTML pré-renderizado o React escaparia aspas e '>' */}
      <style dangerouslySetInnerHTML={{ __html: `
        .pp {
          --paper: #FAF8F4;
          --ink: #2A2E25;
          --ink-soft: rgba(42,46,37,0.76);
          --forest: #55694C;
          --forest-deep: #3D4C37;
          --dusk: #262F20;
          --mauve: #A9677A;
          --cream-on-dusk: #F1ECDC;
          font-family: 'Playfair Display', 'Playfair Fallback', Georgia, serif;
          background: var(--paper);
          color: var(--ink);
          min-height: 100vh;
          display: flex; flex-direction: column;
        }
        .pp * { box-sizing: border-box; }
        .pp a { color: var(--forest-deep); text-underline-offset: 3px; }
        .pp a:hover { color: var(--mauve); }
        .pp :focus-visible { outline: 2.5px solid var(--mauve); outline-offset: 3px; border-radius: 4px; }
        .pp-wrap { max-width: 760px; margin: 0 auto; padding: 0 1.4rem; width: 100%; }

        .pp-topo { border-bottom: 1px solid rgba(42,46,37,0.08); background: rgba(250,248,244,0.94); }
        .pp-topo .pp-wrap {
          max-width: 1180px;
          display: flex; align-items: center; justify-content: space-between; gap: 1rem;
          padding-top: 1.1rem; padding-bottom: 1.1rem;
        }
        .pp-marca { text-decoration: none; display: flex; flex-direction: column; gap: 0.15rem; }
        .pp-marca strong { font-size: 1.05rem; font-weight: 600; color: var(--ink); }
        .pp-marca span { font-size: 0.72rem; color: var(--forest); letter-spacing: 0.02em; }
        .pp-voltar {
          display: inline-flex; align-items: center; gap: 0.4rem;
          font-size: 0.88rem; text-decoration: none; white-space: nowrap;
        }

        .pp-conteudo { flex: 1; padding: 3rem 0 4.5rem; }
        @media (min-width: 768px) { .pp-conteudo { padding: 4.5rem 0 6rem; } }
        .pp-eyebrow {
          font-size: 0.74rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--forest); margin: 0 0 0.9rem;
        }
        .pp h1 { font-size: clamp(2rem, 5vw, 2.8rem); font-weight: 600; line-height: 1.15; margin: 0 0 1rem; }
        .pp-data { font-size: 0.86rem; color: var(--ink-soft); margin: 0 0 2.4rem; }
        .pp h2 {
          font-size: 1.35rem; font-weight: 600; line-height: 1.3;
          margin: 2.6rem 0 0.9rem; color: var(--forest-deep);
        }
        .pp p, .pp li { font-size: 1rem; line-height: 1.75; color: var(--ink-soft); }
        .pp p { margin: 0 0 1rem; }
        .pp ul { margin: 0 0 1rem; padding-left: 1.2rem; }
        .pp li { margin-bottom: 0.45rem; }
        .pp strong { color: var(--ink); font-weight: 600; }
        .pp-resumo {
          background: #F0ECE4; border-radius: 18px; padding: 1.4rem 1.5rem; margin: 0 0 1rem;
        }
        .pp-resumo ul { margin: 0; }

        .pp-contato {
          border: 1px solid rgba(42,46,37,0.12); border-radius: 18px;
          padding: 1.3rem 1.5rem; margin: 0 0 1rem; background: #FEFDFB;
        }
        .pp-contato p { margin: 0.2rem 0; }

        .pp-cookies { display: grid; gap: 0.9rem; margin: 0 0 1.2rem; }
        .pp-cookie {
          border: 1px solid rgba(42,46,37,0.12); border-radius: 16px;
          padding: 1.1rem 1.3rem; background: #FEFDFB;
        }
        .pp-cookie-topo { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0.3rem 1rem; margin-bottom: 0.5rem; }
        .pp-cookie code { font-family: ui-monospace, Consolas, monospace; font-size: 0.9rem; color: var(--ink); }
        .pp-cookie-tipo { font-size: 0.78rem; color: var(--forest); font-weight: 600; }
        .pp-cookie dl { margin: 0; display: grid; grid-template-columns: auto 1fr; gap: 0.25rem 0.9rem; }
        .pp-cookie dt { font-size: 0.85rem; color: var(--ink); font-weight: 600; }
        .pp-cookie dd { margin: 0; font-size: 0.9rem; line-height: 1.55; color: var(--ink-soft); }

        .pp-botao {
          font: inherit; font-size: 0.92rem; font-weight: 500;
          padding: 0.65rem 1.3rem; border-radius: 999px; cursor: pointer;
          background: var(--forest-deep); color: var(--paper); border: 1.5px solid var(--forest-deep);
          transition: background 0.3s ease;
        }
        .pp-botao:hover { background: #2F3B2A; }

        .pp-rodape { background: var(--dusk); color: rgba(241,236,220,0.6); font-size: 0.8rem; }
        .pp-rodape .pp-wrap {
          max-width: 1180px;
          display: flex; flex-wrap: wrap; gap: 0.8rem 1.5rem; justify-content: space-between;
          padding-top: 1.6rem; padding-bottom: 1.6rem;
        }
        .pp-rodape a { color: inherit; }
        .pp-rodape a:hover { color: #fff; }
      ` }} />

      <header className="pp-topo">
        <div className="pp-wrap">
          <a href="/" className="pp-marca">
            <strong>{NOME}</strong>
            <span>Psicóloga Clínica · {CRP}</span>
          </a>
          <a href="/" className="pp-voltar"><ArrowLeft size={16} aria-hidden="true" /> Voltar ao site</a>
        </div>
      </header>

      <main className="pp-conteudo">
        <div className="pp-wrap">
          <p className="pp-eyebrow">Privacidade e cookies</p>
          <h1>Política de Privacidade</h1>
          <p className="pp-data">Última atualização: {ATUALIZADA_EM}</p>

          <div className="pp-resumo">
            <p><strong>Em resumo:</strong></p>
            <ul>
              <li>Este site não tem formulários nem cadastro. Não pedimos seu nome, telefone ou e-mail aqui.</li>
              <li>Cookies de medição e de anúncios só são ativados se você clicar em <strong>Aceitar</strong>.</li>
              <li>Quando você clica no WhatsApp, contamos apenas o clique, sem número, nome ou mensagem.</li>
              <li>O que você conversa com a psicóloga é protegido pelo sigilo profissional e nunca vai para o Google.</li>
            </ul>
          </div>

          <h2>1. Quem é a responsável pelos seus dados</h2>
          <p>
            A responsável pelo tratamento dos dados pessoais deste site ({SITE}) é a psicóloga{' '}
            <strong>{NOME}</strong>, {CRP}. Ela mesma atende os pedidos sobre privacidade e dados pessoais:
          </p>
          <div className="pp-contato">
            <p><strong>{NOME}</strong> — {CRP}</p>
            <p>E-mail: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            <p>WhatsApp: <a href={waLink()} target="_blank" rel="noopener noreferrer">{WHATSAPP_EXIBICAO}</a></p>
          </div>

          <h2>2. Quais dados são tratados</h2>
          <p><strong>Ao navegar pelo site.</strong> Se você aceitar os cookies, ferramentas do Google podem registrar
            informações técnicas da visita: páginas vistas, tipo de aparelho e navegador, região aproximada
            (estimada pelo endereço IP), se você chegou por um anúncio e se clicou no botão do WhatsApp.
            Esses dados servem para medir visitas e o resultado dos anúncios, de forma estatística.</p>
          <p><strong>Ao clicar no WhatsApp.</strong> O site registra só que houve um clique. Não enviamos ao
            Google nenhum dado da conversa: nem número de telefone, nem nome, nem mensagem.</p>
          <p><strong>Ao conversar pelo WhatsApp ou por e-mail.</strong> As informações que você mesmo enviar
            (nome, telefone, mensagens) são usadas só para responder e agendar o atendimento. A conversa passa
            pelo WhatsApp (empresa Meta) ou pelo seu provedor de e-mail, que têm políticas de privacidade próprias.</p>
          <p><strong>Durante o atendimento psicológico.</strong> Tudo o que é tratado nas sessões é protegido
            pelo sigilo profissional previsto no Código de Ética Profissional do Psicólogo e segue as normas do
            Conselho Federal de Psicologia. Essas informações nunca são usadas em anúncios nem compartilhadas
            com ferramentas de medição.</p>

          <h2>3. Cookies</h2>
          <p>
            Cookies são pequenos arquivos guardados no seu navegador. Ao entrar no site pela primeira vez,
            você vê um aviso com as opções <strong>Aceitar</strong> e <strong>Recusar</strong>. Até você
            escolher, e se você recusar, nenhum cookie de medição ou de anúncios é ativado.
          </p>
          <div className="pp-cookies">
            {cookies.map((c) => (
              <div className="pp-cookie" key={c.nome}>
                <div className="pp-cookie-topo">
                  <code>{c.nome}</code>
                  <span className="pp-cookie-tipo">{c.tipo}</span>
                </div>
                <dl>
                  <dt>De quem</dt><dd>{c.quem}</dd>
                  <dt>Para quê</dt><dd>{c.para}</dd>
                  <dt>Duração</dt><dd>{c.duracao}</dd>
                  {c.obs && (<><dt>Obs.</dt><dd>{c.obs}</dd></>)}
                </dl>
              </div>
            ))}
          </div>
          <p>Você pode mudar sua escolha a qualquer momento:</p>
          <p>
            <button type="button" className="pp-botao" data-cookies-preferencias>
              Mudar preferências de cookies
            </button>
          </p>
          <p>Também é possível apagar ou bloquear cookies nas configurações do seu navegador.</p>

          <h2>4. Google Ads e Google Tag Manager</h2>
          <p>
            Este site usa o <strong>Google Tag Manager</strong>, uma ferramenta do Google que organiza e carrega
            os códigos de medição. Ele, por si só, não grava cookies: só carrega as ferramentas de acordo com
            a sua escolha no aviso de cookies.
          </p>
          <p>
            Também usamos o <strong>Google Ads</strong> para divulgar o consultório. Com o seu consentimento,
            o Google Ads usa cookies para saber se uma visita veio de um anúncio e se ela resultou em um contato
            pelo WhatsApp. Isso nos ajuda a avaliar se os anúncios funcionam.
          </p>
          <p>Para proteger sua privacidade, o site usa o <strong>Modo de Consentimento do Google</strong>:</p>
          <ul>
            <li>Tudo começa como <strong>negado</strong>. A permissão só muda se você clicar em Aceitar.</li>
            <li>
              <strong>Não usamos anúncios personalizados nem remarketing.</strong> Mesmo que você aceite, sua
              visita não é usada para mostrar anúncios deste consultório a você em outros sites.
            </li>
            <li>
              Se você recusar, o Google não grava cookies e pode receber apenas sinais básicos, sem cookies
              e sem identificadores de anúncio (por exemplo, que houve uma visita). Como em qualquer acesso pela
              internet, o endereço IP é transmitido tecnicamente nessas comunicações.
            </li>
          </ul>
          <p>
            O Google trata esses dados segundo a própria{' '}
            <a href="https://policies.google.com/privacy?hl=pt-BR" target="_blank" rel="noopener noreferrer">Política de Privacidade</a>.
            Veja também{' '}
            <a href="https://policies.google.com/technologies/partner-sites?hl=pt-BR" target="_blank" rel="noopener noreferrer">
              como o Google usa dados de sites que usam os serviços dele
            </a>. Os servidores do Google podem ficar fora do Brasil.
          </p>

          <h2>5. Por que tratamos esses dados (bases legais)</h2>
          <ul>
            <li><strong>Cookies de medição e de anúncios:</strong> seu consentimento (Lei Geral de Proteção de Dados, LGPD, art. 7º, I), que pode ser retirado a qualquer momento.</li>
            <li><strong>Guardar a sua escolha sobre cookies:</strong> necessário para respeitar essa escolha.</li>
            <li><strong>Responder contatos e agendar:</strong> atender um pedido seu antes de iniciar o atendimento (LGPD, art. 7º, V).</li>
            <li><strong>Registros do atendimento psicológico:</strong> cumprimento das obrigações da profissão e tutela da saúde, com sigilo (LGPD, art. 11).</li>
          </ul>

          <h2>6. Com quem os dados podem ser compartilhados</h2>
          <ul>
            <li><strong>Google</strong> (Google Ads e Google Tag Manager), conforme a sua escolha sobre cookies.</li>
            <li><strong>Meta</strong> (WhatsApp), quando você decide iniciar uma conversa.</li>
            <li><strong>Empresa de hospedagem do site</strong>, que mantém registros técnicos de acesso para o site funcionar com segurança.</li>
          </ul>
          <p>Seus dados não são vendidos nem cedidos para outros fins.</p>

          <h2>7. Por quanto tempo</h2>
          <p>
            A sua escolha sobre cookies fica guardada por 12 meses; depois o aviso aparece de novo. Os cookies do
            Google duram os prazos indicados acima. Mensagens de contato são mantidas só pelo tempo necessário
            para o agendamento e o atendimento, e os registros profissionais pelo prazo exigido pelas normas da profissão.
          </p>

          <h2>8. Seus direitos</h2>
          <p>Pela LGPD, você pode, a qualquer momento:</p>
          <ul>
            <li>confirmar se tratamos dados seus e ter acesso a eles;</li>
            <li>corrigir dados incompletos ou desatualizados;</li>
            <li>pedir a eliminação de dados tratados com o seu consentimento;</li>
            <li>retirar o consentimento (inclusive pelo botão de preferências de cookies);</li>
            <li>saber com quem seus dados foram compartilhados;</li>
            <li>pedir a portabilidade dos dados, quando aplicável.</li>
          </ul>
          <p>
            Para isso, escreva para <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Se achar que seu pedido não foi
            atendido, você também pode procurar a{' '}
            <a href="https://www.gov.br/anpd/pt-br" target="_blank" rel="noopener noreferrer">Autoridade Nacional de Proteção de Dados (ANPD)</a>.
          </p>

          <h2>9. Segurança</h2>
          <p>
            O site usa conexão segura (HTTPS) e não guarda dados pessoais em banco de dados próprio. A mensagem
            pronta do botão do WhatsApp ("Olá, vim pelo site") não contém nenhum dado seu.
          </p>

          <h2>10. Mudanças nesta política</h2>
          <p>
            Esta política pode ser atualizada, por exemplo, se o site passar a usar uma ferramenta nova. A data da
            última atualização fica sempre no topo desta página.
          </p>
        </div>
      </main>

      <footer className="pp-rodape">
        <div className="pp-wrap">
          <span>© {new Date().getFullYear()} {NOME} — Psicóloga. {CRP}.</span>
          <span><a href="/">Voltar ao site</a> · <a href={ROTA_PRIVACIDADE} aria-current="page">Política de Privacidade</a></span>
        </div>
      </footer>
    </div>
  );
}
