# Tradux · Demo

Tradução de conversa em tempo real com fone: uma pessoa fala, a outra ouve a tradução e lê a legenda na tela.

**Demo ao vivo:** https://tradux-demo.pages.dev

> Esta é uma **demonstração**. O app real está ativo, em repositório privado.

| Celular | Menu |
| --- | --- |
| <img src="docs/celular.png" alt="Tela de escuta no celular" width="260"> | <img src="docs/celular-menu.png" alt="Menu aberto" width="260"> |

<img src="docs/desktop.png" alt="Tela de escuta no computador" width="720">

## O que dá para testar

- Escolher o idioma que você quer ouvir (6 opções) e tocar em **Ouvir**
- Ver a fala original e a tradução aparecerem, com a voz do navegador
- Idioma do site (português ou inglês) e tema (claro, escuro ou automático)

## Regras da conversa

- A outra pessoa fala inglês. Se você escolher ouvir em inglês, ela fala espanhol.
- Nada é salvo: recarregar ou tocar em **Reiniciar demo** volta tudo ao início.

## Demo x app real

| | Demo | App real |
| --- | --- | --- |
| Tradução | Conversa fictícia, roteirizada | Ao vivo, por inteligência artificial |
| Microfone | Não usa | Usa |
| Voz | Do navegador | Da própria tradução |
| Entrada | Sem login | Só por convite |
| Idiomas | 6 | Muitos outros |

## Tecnologias

React, TypeScript, Vite, SCSS com BEM, voz do navegador (Web Speech API).

## Rodar localmente

```bash
npm install
npm run dev
```

## Direitos

© 2026 Samara Burle. Todos os direitos reservados.
