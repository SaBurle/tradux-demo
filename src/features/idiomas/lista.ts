import { CODIGOS_IDIOMAS, IDIOMA_PADRAO, idiomaValido, type CodigoIdioma } from './codigos'

export interface Idioma {
  codigo: CodigoIdioma
  nome: string
}

const cache = new Map<string, Idioma[]>()

/** Lista de idiomas com nomes na língua da interface (gerados pelo navegador) */
export function idiomasEm(lingua: string): Idioma[] {
  const salvo = cache.get(lingua)
  if (salvo) return salvo
  const nomes = new Intl.DisplayNames([lingua], { type: 'language' })
  const lista = CODIGOS_IDIOMAS.map((codigo) => {
    const nome = nomes.of(codigo) ?? codigo
    return { codigo, nome: nome.charAt(0).toLocaleUpperCase(lingua) + nome.slice(1) }
  }).sort((a, b) => a.nome.localeCompare(b.nome, lingua))
  cache.set(lingua, lista)
  return lista
}

export function nomeDoIdioma(codigo: CodigoIdioma, lingua: string): string {
  return idiomasEm(lingua).find((i) => i.codigo === codigo)?.nome ?? codigo
}

/** Sugere o idioma do aparelho, se estiver na lista; senão, português do Brasil */
export function idiomaInicial(): CodigoIdioma {
  const doAparelho = navigator.language
  if (idiomaValido(doAparelho)) return doAparelho
  const base = doAparelho.split('-')[0]
  if (base === 'pt') return IDIOMA_PADRAO
  return idiomaValido(base) ? base : IDIOMA_PADRAO
}

/** Busca sem diferenciar acentos nem maiúsculas */
export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}
