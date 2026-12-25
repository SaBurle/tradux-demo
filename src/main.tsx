import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './shared/styles/main.scss'
import App from './App.tsx'
import { ProvedorLinguaInterface } from './shared/i18n/LinguaInterface'
import { ProvedorTema } from './shared/tema/ProvedorTema'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProvedorTema>
      <ProvedorLinguaInterface>
        <App />
      </ProvedorLinguaInterface>
    </ProvedorTema>
  </StrictMode>,
)
