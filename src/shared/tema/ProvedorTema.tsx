import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { ContextoTema, type Tema } from './contexto'

export function ProvedorTema({ children }: { children: ReactNode }) {
  const [tema, setTema] = useState<Tema>('auto')

  // O CSS lê data-tema na página: "claro" e "escuro" forçam; "auto" segue o aparelho
  useEffect(() => {
    document.documentElement.dataset.tema = tema
  }, [tema])

  const valor = useMemo(() => ({ tema, setTema }), [tema])
  return <ContextoTema.Provider value={valor}>{children}</ContextoTema.Provider>
}
