import type { MouseEvent, ReactNode } from 'react'
import { caminhoDe, navegar, type Pagina } from './navegacao'

interface Props {
  para: Pagina
  className?: string
  children: ReactNode
  aoNavegar?: () => void
}

/** Link para outra página do app, sem recarregar (Ctrl/Cmd + clique ainda abre em nova aba) */
export function LinkInterno({ para, className, children, aoNavegar }: Props) {
  const aoClicar = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    aoNavegar?.()
    navegar(para)
  }
  return (
    <a className={className} href={caminhoDe(para)} onClick={aoClicar}>
      {children}
    </a>
  )
}
