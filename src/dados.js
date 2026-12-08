/* ------------------------------------------------------------------
   Dados de contato — usados no site e na Política de Privacidade.
   Trocou aqui, troca nos dois lugares.
------------------------------------------------------------------- */
export const NOME = 'Vanessa de Campos Francisco';
export const CRP = 'CRP 06/43399';
export const EMAIL = 'vanessadecamposf@outlook.com';
export const WHATSAPP_NUMBER = '5511987136847'; // formato: 55 + DDD + número, sem espaços/símbolos
export const WHATSAPP_EXIBICAO = '(11) 98713-6847';
export const WHATSAPP_MENSAGEM = 'Olá, vim pelo site'; // mensagem pronta, sem dados pessoais
export const SITE = 'psivanessacampos.com';
export const ROTA_PRIVACIDADE = '/politica-de-privacidade';

export function waLink(mensagem = WHATSAPP_MENSAGEM) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
}
