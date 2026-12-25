import './fundo-ondas.scss'

// Fundo decorativo: feixes de ondas de som em linhas finas (proposta 2).
// Desenhado uma vez em SVG; o movimento é só CSS e para com "reduzir movimento".

const LARGURA = 1600
const ALTURA = 400
const LINHAS = 18

function onda(fase: number, amplitude: number): string {
  const pontos: string[] = []
  for (let x = 0; x <= LARGURA; x += 20) {
    const t = (x / LARGURA) * Math.PI * 4 + fase
    // Duas senoides somadas deixam a onda menos "certinha"
    const y = ALTURA / 2 + Math.sin(t) * amplitude + Math.sin(t * 0.5 + fase) * amplitude * 0.35
    pontos.push(`${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`)
  }
  return pontos.join(' ')
}

const CAMINHOS = Array.from({ length: LINHAS }, (_, i) => onda(i * 0.11, 60 + i * 4))

export function FundoOndas() {
  return (
    <div className="fundo-ondas" aria-hidden="true">
      <svg
        className="fundo-ondas__feixe"
        viewBox={`0 0 ${LARGURA} ${ALTURA}`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="fundo-ondas-cor" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" style={{ stopColor: 'var(--onda-1)' }} />
            <stop offset="0.5" style={{ stopColor: 'var(--onda-2)' }} />
            <stop offset="1" style={{ stopColor: 'var(--onda-3)' }} />
          </linearGradient>
        </defs>
        <g className="fundo-ondas__linhas" stroke="url(#fundo-ondas-cor)" fill="none">
          {CAMINHOS.map((d, i) => (
            <path key={i} d={d} strokeWidth={1} opacity={0.25 + (i / LINHAS) * 0.6} />
          ))}
        </g>
      </svg>
    </div>
  )
}
