import "server-only";

// Dados fictícios. Os campos internos nunca saem deste módulo.
const registros = [
  {
    id: 1,
    titulo: "Rematrícula 2027.1",
    descricao: "Fique atento ao período de rematrícula no calendário acadêmico.",
    categoria: "Ensino",
    data: "2026-11-23",
    publicado: true,
    notaInterna: "SEGREDO-IFMS: revisar pendências antes do prazo.",
  },
  {
    id: 2,
    titulo: "Mostra de Projetos de ADS",
    descricao: "Os estudantes apresentarão os Projetos Integradores do semestre.",
    categoria: "Eventos",
    data: "2026-11-25",
    publicado: true,
    notaInterna: "SEGREDO-IFMS: orçamento ainda em análise.",
  },
  {
    id: 3,
    titulo: "Rascunho reservado",
    descricao: "SEGREDO-IFMS: comunicado ainda não autorizado.",
    categoria: "Gestão",
    data: "2026-11-26",
    publicado: false,
    notaInterna: "SEGREDO-IFMS: uso restrito.",
  },
];

export async function listarComunicados() {
  return registros
    .filter((registro) => registro.publicado)
    .map(({ id, titulo, descricao, categoria, data }) => ({
      id,
      titulo,
      descricao,
      categoria,
      data,
    }));
}