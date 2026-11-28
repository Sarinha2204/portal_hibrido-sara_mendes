"use client";

import { useContext } from "react";
import { AcessibilidadeContext } from "@/app/providers";

export default function BarraAcessibilidade() {
  const { altoContraste, fonteAmpliada, alternarContraste, alternarFonte } =
    useContext(AcessibilidadeContext);

  return (
    <div className="barra" role="group" aria-label="Acessibilidade">
      <button type="button" onClick={alternarContraste}>
        <span aria-hidden="true">◐ </span>
        Alto contraste: {altoContraste ? "Ativado" : "Desativado"}
      </button>
      <button type="button" onClick={alternarFonte}>
        <span aria-hidden="true">A+ </span>
        Fonte: {fonteAmpliada ? "Ampliada" : "Normal"}
      </button>
    </div>
  );
}