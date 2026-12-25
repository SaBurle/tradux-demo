import { useLayoutEffect, useRef, useState } from 'react'
import { useLinguaInterface } from '../../../shared/i18n/contexto'

const MARGEM_FIM = 24 // px: perto disso do fim já conta como "no fim"

interface Props {
  titulo: string
  texto: string
  destaque?: boolean
}

/** Caixa de legenda que acompanha o texto novo, como num chat.
 *  Se a pessoa subir para reler, ela não é puxada de volta até voltar ao fim. */
export function Legenda({ titulo, texto, destaque = false }: Props) {
  const caixa = useRef<HTMLParagraphElement>(null)
  const [noFim, setNoFim] = useState(true)
  const { t } = useLinguaInterface()

  useLayoutEffect(() => {
    const el = caixa.current
    if (el && noFim) el.scrollTop = el.scrollHeight
  }, [texto, noFim])

  const aoRolar = () => {
    const el = caixa.current
    if (!el) return
    setNoFim(el.scrollHeight - el.scrollTop - el.clientHeight <= MARGEM_FIM)
  }

  const irParaOFim = () => {
    const el = caixa.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
    setNoFim(true)
  }

  return (
    <div className={`painel-traducao__legenda${destaque ? ' painel-traducao__legenda--traduzida' : ''}`}>
      <h2 className="painel-traducao__titulo">{titulo}</h2>
      <p ref={caixa} className="painel-traducao__texto" onScroll={aoRolar}>
        {texto || '—'}
      </p>
      {!noFim && (
        <button type="button" className="painel-traducao__ir-fim" onClick={irParaOFim}>
          {t.voltarAoFim}
        </button>
      )}
    </div>
  )
}
