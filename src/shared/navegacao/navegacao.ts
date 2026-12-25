import { useSyncExternalStore } from 'react'

// Navegação entre as páginas do app sem recarregar (a tela não pisca).
// Páginas: início ("/") e segurança ("/seguranca").

export type Pagina = 'inicio' | 'seguranca'

const CAMINHO: Record<Pagina, string> = { inicio: '/', seguranca: '/seguranca' }

function paginaAtual(): Pagina {
  return window.location.pathname.replace(/\/+$/, '') === '/seguranca' ? 'seguranca' : 'inicio'
}

const ouvintes = new Set<() => void>()

function avisar() {
  ouvintes.forEach((ouvinte) => ouvinte())
}

function assinar(ouvinte: () => void) {
  ouvintes.add(ouvinte)
  window.addEventListener('popstate', ouvinte)
  return () => {
    ouvintes.delete(ouvinte)
    window.removeEventListener('popstate', ouvinte)
  }
}

export function navegar(pagina: Pagina) {
  if (pagina === paginaAtual()) return
  window.history.pushState(null, '', CAMINHO[pagina])
  window.scrollTo(0, 0)
  avisar()
}

export function usePagina(): Pagina {
  return useSyncExternalStore(assinar, paginaAtual)
}

export function caminhoDe(pagina: Pagina): string {
  return CAMINHO[pagina]
}
