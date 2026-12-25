// Tipos do bloco de tradução, independentes do fornecedor (Gemini, OpenAI...).

export type StatusTraducao = 'parado' | 'conectando' | 'ouvindo' | 'erro'

export interface EventosTraducao {
  /** Texto do que foi ouvido (idioma original), em pedaços */
  aoTextoOriginal: (trecho: string) => void
  /** Texto da tradução, em pedaços */
  aoTextoTraduzido: (trecho: string) => void
  aoStatus: (status: StatusTraducao) => void
  aoErro: () => void
}

export interface SessaoTraducao {
  parar: () => void
}
