"use client";

import { createContext, useState } from "react";

export const AcessibilidadeContext = createContext(null);

export default function Providers({ children }) {
  const [altoContraste, setAltoContraste] = useState(false);
  const [fonteAmpliada, setFonteAmpliada] = useState(false);

  const valor = {
    altoContraste,
    fonteAmpliada,
    alternarContraste: () => setAltoContraste((atual) => !atual),
    alternarFonte: () => setFonteAmpliada((atual) => !atual),
  };

  const classes = [
    "aplicacao",
    altoContraste ? "alto-contraste" : "",
    fonteAmpliada ? "fonte-ampliada" : "",
  ].join(" ");

  return (
    <AcessibilidadeContext.Provider value={valor}>
      <div className={classes}>{children}</div>
    </AcessibilidadeContext.Provider>
  );
}