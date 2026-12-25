import { createContext, useContext } from 'react'

export const TEMAS = ['claro', 'escuro', 'auto'] as const
export type Tema = (typeof TEMAS)[number]

export function temaValido(valor: unknown): valor is Tema {
  return TEMAS.includes(valor as Tema)
}

export interface ValorTema {
  tema: Tema
  setTema: (tema: Tema) => void
}

export const ContextoTema = createContext<ValorTema | null>(null)

export function useTema(): ValorTema {
  const valor = useContext(ContextoTema)
  if (!valor) throw new Error('useTema fora do ProvedorTema')
  return valor
}
