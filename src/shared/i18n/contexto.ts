import { createContext, useContext } from 'react'
import type { LinguaInterface, Textos } from './textos'

export interface ValorContexto {
  lingua: LinguaInterface
  setLingua: (lingua: LinguaInterface) => void
  t: Textos
}

export const Contexto = createContext<ValorContexto | null>(null)

export function useLinguaInterface(): ValorContexto {
  const valor = useContext(Contexto)
  if (!valor) throw new Error('useLinguaInterface fora do ProvedorLinguaInterface')
  return valor
}
