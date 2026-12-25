import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { CodigoIdioma } from "../codigos";
import { useLinguaInterface } from "../../../shared/i18n/contexto";
import { idiomasEm, nomeDoIdioma, normalizar } from "../lista";
import "./seletor-idioma.scss";

interface Props {
  valor: CodigoIdioma;
  /** Últimos idiomas escolhidos antes do atual (aparecem no topo) */
  recentes?: CodigoIdioma[];
  aoMudar: (codigo: CodigoIdioma) => void;
  bloqueado?: boolean;
}

export function SeletorIdioma({
  valor,
  recentes = [],
  aoMudar,
  bloqueado = false,
}: Props) {
  const [aberto, setAberto] = useState(false);
  const [busca, setBusca] = useState("");
  const campoBusca = useRef<HTMLInputElement>(null);
  const idLista = useId();
  const { lingua, t } = useLinguaInterface();
  const idiomas = idiomasEm(lingua);

  const filtrados = useMemo(() => {
    const termo = normalizar(busca.trim());
    return termo
      ? idiomas.filter((i) => normalizar(i.nome).includes(termo))
      : idiomas;
  }, [busca, idiomas]);

  // Recentes só com a busca vazia (e sem repetir o idioma atual)
  const listaRecentes = busca.trim() ? [] : recentes.filter((c) => c !== valor);

  useEffect(() => {
    if (aberto) campoBusca.current?.focus();
  }, [aberto]);

  const escolher = (codigo: CodigoIdioma) => {
    // Tocar no idioma atual só fecha a lista, sem mudar nada
    if (codigo !== valor) aoMudar(codigo);
    setAberto(false);
    setBusca("");
  };

  return (
    <div className="seletor-idioma">
      <span className="seletor-idioma__rotulo">{t.perguntaIdioma}</span>

      <button
        type="button"
        className="seletor-idioma__atual"
        onClick={() => setAberto((a) => !a)}
        disabled={bloqueado}
        aria-expanded={aberto}
        aria-controls={idLista}
        title={bloqueado ? t.pareParaTrocar : undefined}
      >
        <span>{nomeDoIdioma(valor, lingua)}</span>
        <span className="seletor-idioma__seta" aria-hidden="true">
          ▾
        </span>
      </button>

      {aberto && (
        <div className="seletor-idioma__painel">
          <input
            ref={campoBusca}
            type="search"
            className="seletor-idioma__busca"
            placeholder={t.buscarIdioma}
            value={busca}
            maxLength={40}
            onChange={(e) => setBusca(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setAberto(false);
              if (e.key === "Enter" && filtrados[0])
                escolher(filtrados[0].codigo);
            }}
            aria-label={t.buscarIdioma}
          />
          <ul
            id={idLista}
            className="seletor-idioma__lista"
            role="listbox"
            aria-label={t.idiomas}
          >
            {listaRecentes.length > 0 && (
              <>
                <li
                  className="seletor-idioma__grupo seletor-idioma__grupo--recentes"
                  role="presentation"
                >
                  {t.recentes}
                </li>
                {listaRecentes.map((codigo) => (
                  <li key={`recente-${codigo}`} role="presentation">
                    <button
                      type="button"
                      role="option"
                      aria-selected={false}
                      className="seletor-idioma__opcao"
                      onClick={() => escolher(codigo)}
                    >
                      {nomeDoIdioma(codigo, lingua)}
                    </button>
                  </li>
                ))}
                <li className="seletor-idioma__grupo" role="presentation">
                  {t.todosIdiomas}
                </li>
              </>
            )}
            {filtrados.map((idioma) => (
              <li key={idioma.codigo} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={idioma.codigo === valor}
                  aria-disabled={idioma.codigo === valor}
                  className={`seletor-idioma__opcao${
                    idioma.codigo === valor
                      ? " seletor-idioma__opcao--atual"
                      : ""
                  }`}
                  onClick={() => escolher(idioma.codigo)}
                >
                  {idioma.nome}
                </button>
              </li>
            ))}
            {filtrados.length === 0 && (
              <li className="seletor-idioma__vazio">{t.nenhumIdioma}</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
