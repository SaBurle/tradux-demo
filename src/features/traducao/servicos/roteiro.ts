// Conversa fictícia da demo, em cada idioma. As falas têm a mesma ordem em todos.
import type { CodigoIdioma } from '../../idiomas/codigos'

export const FALAS = {
  en: [
    'Hi! Are you visiting the city for the first time?',
    'The old market is a ten minute walk from here.',
    'It opens at nine and the fruit stalls are wonderful.',
    'If it rains, you can take the number twelve bus.',
    'Enjoy your day, and have a great trip!',
  ],
  es: [
    '¡Hola! ¿Es la primera vez que visitas la ciudad?',
    'El mercado antiguo está a diez minutos a pie.',
    'Abre a las nueve y los puestos de fruta son maravillosos.',
    'Si llueve, puedes tomar el autobús número doce.',
    '¡Que tengas un buen día y un gran viaje!',
  ],
  'pt-BR': [
    'Oi! É a sua primeira vez visitando a cidade?',
    'O mercado antigo fica a dez minutos a pé daqui.',
    'Ele abre às nove e as barracas de frutas são uma delícia.',
    'Se chover, você pode pegar o ônibus número doze.',
    'Aproveite o dia e faça uma ótima viagem!',
  ],
  fr: [
    'Bonjour ! C’est votre première visite dans la ville ?',
    'Le vieux marché est à dix minutes à pied d’ici.',
    'Il ouvre à neuf heures et les étals de fruits sont superbes.',
    'S’il pleut, vous pouvez prendre le bus numéro douze.',
    'Bonne journée et très bon voyage !',
  ],
  it: [
    'Ciao! È la prima volta che visiti la città?',
    'Il mercato antico è a dieci minuti a piedi da qui.',
    'Apre alle nove e i banchi della frutta sono magnifici.',
    'Se piove, puoi prendere l’autobus numero dodici.',
    'Buona giornata e buon viaggio!',
  ],
  de: [
    'Hallo! Sind Sie zum ersten Mal in der Stadt?',
    'Der alte Markt ist zehn Minuten zu Fuß von hier.',
    'Er öffnet um neun und die Obststände sind wunderbar.',
    'Wenn es regnet, können Sie den Bus Nummer zwölf nehmen.',
    'Einen schönen Tag und eine gute Reise!',
  ],
} satisfies Partial<Record<CodigoIdioma, string[]>>

export type IdiomaDemo = keyof typeof FALAS

/** A outra pessoa fala inglês; quem quer ouvir em inglês escuta alguém em espanhol */
export function idiomaDaOutraPessoa(destino: IdiomaDemo): IdiomaDemo {
  return destino === 'en' ? 'es' : 'en'
}
