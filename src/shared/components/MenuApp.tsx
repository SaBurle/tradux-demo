import { useEffect, useId, useRef, useState } from 'react'
import { useLinguaInterface } from '../i18n/contexto'
import { LINGUAS_INTERFACE, type LinguaInterface } from '../i18n/textos'
import { LinkInterno } from '../navegacao/LinkInterno'
import { TEMAS, useTema, type Tema } from '../tema/contexto'
import { IconeEscudo, IconeLua, IconeMenu, IconeSol } from './Icones'
import './menu-app.scss'

/** Sigla curta mostrada no círculo (pt-BR → PT, en → EN) */
function sigla(codigo: LinguaInterface): string {
  return codigo.split('-')[0].toUpperCase()
}

/** Botão de menu no topo à direita: idioma do site, tema, segurança e reiniciar a demo */
export function MenuApp() {
  const { lingua, setLingua, t } = useLinguaInterface()
  const { tema, setTema } = useTema()
  const [aberto, setAberto] = useState(false)
  const caixa = useRef<HTMLDivElement>(null)
  const idMenu = useId()

  // Fecha ao tocar fora ou apertar Esc
  useEffect(() => {
    if (!aberto) return
    const aoTocarFora = (e: PointerEvent) => {
      if (!caixa.current?.contains(e.target as Node)) {
        setAberto(false)
      }
    }
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAberto(false)
      }
    }
    document.addEventListener('pointerdown', aoTocarFora)
    document.addEventListener('keydown', aoTeclar)
    return () => {
      document.removeEventListener('pointerdown', aoTocarFora)
      document.removeEventListener('keydown', aoTeclar)
    }
  }, [aberto])

  // Idioma do site: um toque passa para o próximo da lista
  const linguaAtual = LINGUAS_INTERFACE.findIndex((l) => l.codigo === lingua)
  const proximaLingua = LINGUAS_INTERFACE[(linguaAtual + 1) % LINGUAS_INTERFACE.length]

  // Tema: claro → escuro → automático
  const nomeTema: Record<Tema, string> = { claro: t.temaClaro, escuro: t.temaEscuro, auto: t.temaAuto }
  const proximoTema = TEMAS[(TEMAS.indexOf(tema) + 1) % TEMAS.length]

  return (
    <div className="menu-app" ref={caixa}>
      <button
        type="button"
        className={`menu-app__botao${aberto ? ' menu-app__botao--aberto' : ''}`}
        onClick={() => {
          setAberto((a) => !a)
          }}
        aria-expanded={aberto}
        aria-controls={idMenu}
        aria-label={t.menu}
        title={t.menu}
      >
        <IconeMenu className="menu-app__icone-menu" />
      </button>

      {aberto && (
        <div id={idMenu} className="menu-app__painel">
          <button
            type="button"
            className="menu-app__item"
            onClick={() => setLingua(proximaLingua.codigo)}
            aria-label={`${t.idiomaDoSite}: ${LINGUAS_INTERFACE[linguaAtual].nome}. ${t.mudarIdiomaSite} ${proximaLingua.nome}`}
          >
            <span>
              {t.idiomaDoSite}: <strong>{LINGUAS_INTERFACE[linguaAtual].nome}</strong>
            </span>
            <span className="menu-app__circulo menu-app__circulo--lingua" aria-hidden="true">
              {sigla(lingua)}
            </span>
          </button>

          <button
            type="button"
            className="menu-app__item"
            onClick={() => setTema(proximoTema)}
            aria-label={`${t.tema}: ${nomeTema[tema]}. ${t.mudarTemaPara} ${nomeTema[proximoTema]}`}
          >
            <span>
              {t.tema}: <strong>{nomeTema[tema]}</strong>
            </span>
            <span className={`menu-app__circulo menu-app__circulo--${tema}`} aria-hidden="true">
              {tema === 'claro' && <IconeSol />}
              {tema === 'escuro' && <IconeLua />}
              {tema === 'auto' && 'AUT'}
            </span>
          </button>

          <LinkInterno className="menu-app__item" para="seguranca" aoNavegar={() => setAberto(false)}>
            <span>{t.segurancaTermos}</span>
            <IconeEscudo className="menu-app__item-icone" />
          </LinkInterno>

          <button type="button" className="menu-app__item" onClick={() => window.location.assign('/')}>
            <span>{t.reiniciar}</span>
          </button>

          <p className="menu-app__aviso">{t.avisoDemo}</p>
        </div>
      )}
    </div>
  )
}
