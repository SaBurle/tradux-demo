import { useCallback, useEffect, useRef, useState } from 'react'
import type { SessaoTraducao, StatusTraducao } from '../../../tipos/traducao'
import { iniciarTraducao } from '../servicos/demo'
import type { IdiomaDemo } from '../servicos/roteiro'

export function useTraducao() {
  const [status, setStatus] = useState<StatusTraducao>('parado')
  const [original, setOriginal] = useState('')
  const [traduzido, setTraduzido] = useState('')
  const sessao = useRef<SessaoTraducao | null>(null)

  const parar = useCallback(() => {
    sessao.current?.parar()
    sessao.current = null
  }, [])

  const iniciar = useCallback((idiomaDestino: IdiomaDemo) => {
    sessao.current?.parar()
    setOriginal('')
    setTraduzido('')
    sessao.current = iniciarTraducao(idiomaDestino, {
      aoTextoOriginal: (t) => setOriginal((atual) => atual + t),
      aoTextoTraduzido: (t) => setTraduzido((atual) => atual + t),
      aoStatus: setStatus,
      aoErro: () => setStatus('erro'),
    })
  }, [])

  // Ao sair da tela, a conversa e a voz param
  useEffect(() => parar, [parar])

  return { status, original, traduzido, iniciar, parar }
}
