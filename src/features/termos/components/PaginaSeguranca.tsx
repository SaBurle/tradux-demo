import { IconeEscudo } from '../../../shared/components/Icones'
import { useLinguaInterface } from '../../../shared/i18n/contexto'
import { CONTEUDO_TERMOS } from '../conteudo'
import './termos.scss'

/** Seções da página */
function SecoesTermos() {
  const { lingua } = useLinguaInterface()
  const c = CONTEUDO_TERMOS[lingua]
  return (
    <>
      {c.secoes.map((secao) => (
        <section key={secao.titulo} className="termos__secao">
          <h3 className="termos__secao-titulo">{secao.titulo}</h3>
          <ul className="termos__lista">
            {secao.itens.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
      <p className="termos__versao">{c.versao}</p>
    </>
  )
}

/** Página "Segurança e termos" */
export function PaginaSeguranca() {
  const { lingua } = useLinguaInterface()
  const c = CONTEUDO_TERMOS[lingua]

  return (
    <article className="termos">
      <header className="termos__topo">
        <IconeEscudo className="termos__escudo" />
        <h2 className="termos__titulo">{c.titulo}</h2>
        <p className="termos__intro">{c.intro}</p>
      </header>

      <SecoesTermos />
    </article>
  )
}
