// Texto da página "Segurança e termos", por língua do site.
import type { LinguaInterface } from '../../shared/i18n/textos'

export interface Secao {
  titulo: string
  itens: string[]
}

export interface ConteudoTermos {
  titulo: string
  intro: string
  secoes: Secao[]
  versao: string
}

const ptBR: ConteudoTermos = {
  titulo: 'Segurança e termos',
  intro: 'Esta é uma demonstração do Tradux. A conversa é fictícia e já vem escrita.',
  secoes: [
    {
      titulo: 'Privacidade',
      itens: [
        'A demo não pede login e não usa o seu microfone.',
        'Nada é salvo: recarregar a página volta tudo ao início.',
        'A voz é a do seu próprio navegador. Alguns navegadores geram certas vozes pela internet.',
      ],
    },
    {
      titulo: 'Diferenças para o app real',
      itens: [
        'No app real, a tradução é ao vivo, feita por inteligência artificial, e a entrada é só por convite.',
        'Aqui há seis idiomas; o app real oferece muitos outros.',
      ],
    },
    {
      titulo: 'Direitos',
      itens: ['© 2026 Samara Burle. Todos os direitos reservados.'],
    },
  ],
  versao: 'Demonstração',
}

const en: ConteudoTermos = {
  titulo: 'Security and terms',
  intro: 'This is a Tradux demo. The conversation is fictional and scripted.',
  secoes: [
    {
      titulo: 'Privacy',
      itens: [
        'The demo asks for no sign-in and does not use your microphone.',
        'Nothing is saved: reloading the page resets everything.',
        'The voice is your own browser’s. Some browsers generate certain voices online.',
      ],
    },
    {
      titulo: 'Differences from the real app',
      itens: [
        'In the real app, translation is live, done by artificial intelligence, and access is by invitation only.',
        'There are six languages here; the real app offers many more.',
      ],
    },
    {
      titulo: 'Rights',
      itens: ['© 2026 Samara Burle. All rights reserved.'],
    },
  ],
  versao: 'Demo',
}

export const CONTEUDO_TERMOS: Record<LinguaInterface, ConteudoTermos> = { 'pt-BR': ptBR, en }
