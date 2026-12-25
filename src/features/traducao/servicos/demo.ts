// Tradução simulada da demo: sem microfone, chave ou servidor.
// Mostra a conversa do roteiro palavra por palavra e lê a tradução com a voz do navegador.
import type { EventosTraducao, SessaoTraducao } from '../../../tipos/traducao'
import { FALAS, idiomaDaOutraPessoa, type IdiomaDemo } from './roteiro'

const PALAVRA_MS = 220
const PAUSA_MS = 700

export function iniciarTraducao(destino: IdiomaDemo, eventos: EventosTraducao): SessaoTraducao {
  let parado = false
  const esperas = new Set<number>()
  const voz = 'speechSynthesis' in window ? window.speechSynthesis : null

  // Alguns celulares só liberam a voz se a primeira fala sair junto do toque
  voz?.cancel()
  voz?.speak(new SpeechSynthesisUtterance(''))

  const esperar = (ms: number) =>
    new Promise<void>((pronto) => {
      const id = window.setTimeout(() => {
        esperas.delete(id)
        pronto()
      }, ms)
      esperas.add(id)
    })

  const escrever = async (frase: string, enviar: (trecho: string) => void) => {
    for (const palavra of frase.split(' ')) {
      if (parado) return
      enviar(`${palavra} `)
      await esperar(PALAVRA_MS)
    }
  }

  const falar = (frase: string) =>
    new Promise<void>((pronto) => {
      if (!voz || parado) return pronto()
      const fala = new SpeechSynthesisUtterance(frase)
      fala.lang = destino
      // Prefere uma voz instalada no aparelho
      const local = voz.getVoices().find((v) => v.localService && v.lang.replace('_', '-').startsWith(destino.slice(0, 2)))
      if (local) fala.voice = local
      // Se o navegador não avisar o fim da fala, a conversa segue mesmo assim
      const limite = window.setTimeout(() => pronto(), 2000 + frase.length * 90)
      esperas.add(limite)
      const fim = () => {
        window.clearTimeout(limite)
        pronto()
      }
      fala.onend = fim
      fala.onerror = fim
      voz.speak(fala)
    })

  const conversar = async () => {
    eventos.aoStatus('conectando')
    await esperar(600)
    eventos.aoStatus('ouvindo')
    const ouvidas = FALAS[idiomaDaOutraPessoa(destino)]
    for (const [i, ouvida] of ouvidas.entries()) {
      await escrever(ouvida, eventos.aoTextoOriginal)
      const traducao = FALAS[destino][i]
      await Promise.all([escrever(traducao, eventos.aoTextoTraduzido), falar(traducao)])
      await esperar(PAUSA_MS)
    }
    if (!parado) eventos.aoStatus('parado')
  }

  void conversar()

  return {
    parar: () => {
      parado = true
      esperas.forEach((id) => window.clearTimeout(id))
      esperas.clear()
      voz?.cancel()
      eventos.aoStatus('parado')
    },
  }
}
