import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Contexto } from './contexto'
import { TEXTOS, type LinguaInterface } from './textos'

/** Começa na língua do aparelho; a escolha vale até recarregar */
function linguaInicial(): LinguaInterface {
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt-BR' : 'en'
}

export function ProvedorLinguaInterface({ children }: { children: ReactNode }) {
  const [lingua, setLingua] = useState<LinguaInterface>(linguaInicial)

  useEffect(() => {
    document.documentElement.lang = lingua
  }, [lingua])

  const valor = useMemo(() => ({ lingua, setLingua, t: TEXTOS[lingua] }), [lingua])
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}
