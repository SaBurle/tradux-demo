import { useState } from 'react'
import type { CodigoIdioma } from './features/idiomas/codigos'
import { SeletorIdioma } from './features/idiomas/components/SeletorIdioma'
import { idiomaInicial } from './features/idiomas/lista'
import { PaginaSeguranca } from './features/termos/components/PaginaSeguranca'
import { PainelTraducao } from './features/traducao/components/PainelTraducao'
import { FundoOndas } from './shared/components/FundoOndas'
import { MenuApp } from './shared/components/MenuApp'
import { useLinguaInterface } from './shared/i18n/contexto'
import { LinkInterno } from './shared/navegacao/LinkInterno'
import { usePagina } from './shared/navegacao/navegacao'

function App() {
  const { t } = useLinguaInterface()
  const pagina = usePagina()
  // Tudo fica só na memória da aba: recarregar volta ao início
  const [idioma, setIdioma] = useState<CodigoIdioma>(idiomaInicial)
  // Os 2 últimos idiomas escolhidos antes do atual (topo da lista)
  const [recentes, setRecentes] = useState<CodigoIdioma[]>([])

  // Ao escolher outro idioma, o anterior entra no topo dos recentes
  const mudarIdioma = (novo: CodigoIdioma) => {
    if (novo === idioma) return
    setRecentes((atuais) => [idioma, ...atuais.filter((c) => c !== novo && c !== idioma)].slice(0, 2))
    setIdioma(novo)
  }

  const marca = (
    <>
      <img className="app__icone" src="/icone.png" alt="" width="36" height="36" />
      <h1 className="app__nome">Tradux</h1>
    </>
  )

  return (
    <main className="app">
      <FundoOndas />
      <header className="app__cabecalho">
        {/* Na página inicial o logo não é botão; nas outras, volta para o início */}
        {pagina === 'inicio' ? (
          <div className="app__marca">{marca}</div>
        ) : (
          <LinkInterno className="app__marca app__marca--link" para="inicio">
            {marca}
          </LinkInterno>
        )}
        <span className="app__beta">{t.demo}</span>
        <div className="app__acoes">
          <MenuApp />
        </div>
      </header>

      <div className="app__conteudo">
        {pagina === 'seguranca' ? (
          <PaginaSeguranca />
        ) : (
          <PainelTraducao
            idiomaDestino={idioma}
            topo={(ativo) => <SeletorIdioma valor={idioma} recentes={recentes} aoMudar={mudarIdioma} bloqueado={ativo} />}
          />
        )}
      </div>
    </main>
  )
}

export default App
