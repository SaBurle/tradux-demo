import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { ContextoTema, type Tema } from './contexto'

// Barra da janela: regra 13 do sfs/SFS-REGRAS.md (sfstudio-base).
// As cores ficam só no index.html, nas duas tags theme-color (clara e escura).
const barras = [...document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')].map(
  (tag) => ({ tag, tema: tag.media.includes('dark') ? 'escuro' : 'claro', cor: tag.content }),
)

/** A barra segue o tema escolhido no app; em "auto", segue o aparelho */
function pintarBarra(tema: Tema) {
  const escolhida = barras.find((barra) => barra.tema === tema)
  barras.forEach(({ tag, cor }) => {
    tag.content = escolhida?.cor ?? cor
  })
}

export function ProvedorTema({ children }: { children: ReactNode }) {
  const [tema, setTema] = useState<Tema>('auto')

  // O CSS lê data-tema na página: "claro" e "escuro" forçam; "auto" segue o aparelho
  useEffect(() => {
    document.documentElement.dataset.tema = tema
    pintarBarra(tema)
  }, [tema])

  const valor = useMemo(() => ({ tema, setTema }), [tema])
  return <ContextoTema.Provider value={valor}>{children}</ContextoTema.Provider>
}
