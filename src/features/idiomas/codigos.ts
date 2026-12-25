// Idiomas do roteiro da demo (o app real oferece muitos outros).
export const CODIGOS_IDIOMAS = ['de', 'es', 'fr', 'en', 'it', 'pt-BR'] as const

export type CodigoIdioma = (typeof CODIGOS_IDIOMAS)[number]

export const IDIOMA_PADRAO: CodigoIdioma = 'pt-BR'

export function idiomaValido(codigo: unknown): codigo is CodigoIdioma {
  return typeof codigo === 'string' && (CODIGOS_IDIOMAS as readonly string[]).includes(codigo)
}
