import BarraAcessibilidade from "@/components/BarraAcessibilidade";
import { listarComunicados } from "@/services/comunicados";

export default async function PaginaPortal() {
  const comunicados = await listarComunicados();

  return (
    <>
      <BarraAcessibilidade />

      <header className="cabecalho">
        <h1>Portal de Comunicados do IFMS</h1>
        <p>Projeto acadêmico com comunicados fictícios.</p>
      </header>

      <main className="mural">
        {comunicados.map((item) => (
          <article key={item.id} className="cartao">
            <p className="categoria">{item.categoria}</p>
            <h2>{item.titulo}</h2>
            <p>{item.descricao}</p>
            <p>
              Publicado em{" "}
              <time dateTime={item.data}>
                {item.data.split("-").reverse().join("/")}
              </time>
            </p>
          </article>
        ))}
      </main>
    </>
  );
}