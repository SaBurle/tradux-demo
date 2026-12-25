// Textos da interface por língua. Para uma língua nova: acrescentar em LINGUAS_INTERFACE
// e criar o bloco dela abaixo (o TypeScript avisa se faltar algum texto).

export const LINGUAS_INTERFACE = [
  { codigo: 'pt-BR', nome: 'Português' },
  { codigo: 'en', nome: 'English' },
] as const

export type LinguaInterface = (typeof LINGUAS_INTERFACE)[number]['codigo']

const ptBR = {
  demo: 'Demo',
  reiniciar: 'Reiniciar demo',
  avisoDemo: 'Demo: nada é salvo',
  perguntaIdioma: 'Qual idioma você quer ouvir?',
  pareParaTrocar: 'Pare a tradução para trocar o idioma',
  buscarIdioma: 'Buscar idioma',
  idiomas: 'Idiomas',
  nenhumIdioma: 'Nenhum idioma encontrado',
  recentes: 'Recentes',
  todosIdiomas: 'Todos os idiomas',
  ouvir: 'Ouvir',
  parar: 'Parar',
  statusParado: 'Pronto para ouvir',
  statusConectando: 'Conectando...',
  statusOuvindo: 'Ouvindo',
  statusErro: 'Algo deu errado',
  ouvido: 'Ouvido',
  traducao: 'Tradução',
  voltarAoFim: '↓ voltar ao fim',
  idiomaDoSite: 'Idioma do site',
  mudarIdiomaSite: 'Mudar o idioma do site para',
  segurancaTermos: 'Segurança e termos',
  menu: 'Menu do Tradux',
  tema: 'Tema',
  temaClaro: 'claro',
  temaEscuro: 'escuro',
  temaAuto: 'automático',
  mudarTemaPara: 'Mudar o tema para',
}

export type Textos = typeof ptBR

const en: Textos = {
  demo: 'Demo',
  reiniciar: 'Restart demo',
  avisoDemo: 'Demo: nothing is saved',
  perguntaIdioma: 'Which language do you want to hear?',
  pareParaTrocar: 'Stop the translation to change the language',
  buscarIdioma: 'Search language',
  idiomas: 'Languages',
  nenhumIdioma: 'No language found',
  recentes: 'Recent',
  todosIdiomas: 'All languages',
  ouvir: 'Listen',
  parar: 'Stop',
  statusParado: 'Ready to listen',
  statusConectando: 'Connecting...',
  statusOuvindo: 'Listening',
  statusErro: 'Something went wrong',
  ouvido: 'Heard',
  traducao: 'Translation',
  voltarAoFim: '↓ back to the end',
  idiomaDoSite: 'Site language',
  mudarIdiomaSite: 'Change the site language to',
  segurancaTermos: 'Security and terms',
  menu: 'Tradux menu',
  tema: 'Theme',
  temaClaro: 'light',
  temaEscuro: 'dark',
  temaAuto: 'automatic',
  mudarTemaPara: 'Change the theme to',
}

export const TEXTOS: Record<LinguaInterface, Textos> = { 'pt-BR': ptBR, en }
