import type { ReactNode } from 'react'
import { IconeFone, IconeParar } from '../../../shared/components/Icones'
import { useLinguaInterface } from '../../../shared/i18n/contexto'
import { LinkInterno } from '../../../shared/navegacao/LinkInterno'
import { useTraducao } from '../hooks/useTraducao'
import type { IdiomaDemo } from '../servicos/roteiro'
import { Legenda } from './Legenda'
import './painel-traducao.scss'

const CHAVE_STATUS = {
  parado: 'statusParado',
  conectando: 'statusConectando',
  ouvindo: 'statusOuvindo',
  erro: 'statusErro',
} as const

interface Props {
  /** Código do idioma que a pessoa quer ouvir */
  idiomaDestino: IdiomaDemo
  /** Conteúdo do topo do painel (ex.: seletor de idioma); recebe se a tradução está ativa */
  topo?: (ativo: boolean) => ReactNode
}

export function PainelTraducao({ idiomaDestino, topo }: Props) {
  const { status, original, traduzido, iniciar, parar } = useTraducao()
  const ativo = status === 'ouvindo' || status === 'conectando'
  const { t } = useLinguaInterface()

  return (
    <section className="painel-traducao" aria-live="polite">
      {topo?.(ativo)}

      <div className={`painel-traducao__palco${ativo ? ' painel-traducao__palco--ativo' : ''}`}>
        <button
          type="button"
          className={`painel-traducao__botao${ativo ? ' painel-traducao__botao--ativo' : ''}`}
          onClick={ativo ? parar : () => iniciar(idiomaDestino)}
          disabled={status === 'conectando'}
        >
          {ativo ? <IconeParar className="painel-traducao__icone" /> : <IconeFone className="painel-traducao__icone" />}
          {ativo ? t.parar : t.ouvir}
        </button>
      </div>

      {/* Barrinhas de som: só enfeite, mexem enquanto está ouvindo */}
      <div className={`painel-traducao__barras${status === 'ouvindo' ? ' painel-traducao__barras--ativas' : ''}`} aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} />
        ))}
      </div>

      <p className={`painel-traducao__status painel-traducao__status--${status}`}>
        {t[CHAVE_STATUS[status]]}
      </p>

      <div className="painel-traducao__legendas">
        <Legenda titulo={t.ouvido} texto={original} />
        <Legenda titulo={t.traducao} texto={traduzido} destaque />
      </div>

      <p className="painel-traducao__aviso">
        <LinkInterno para="seguranca">{t.segurancaTermos}</LinkInterno>
      </p>
    </section>
  )
}
