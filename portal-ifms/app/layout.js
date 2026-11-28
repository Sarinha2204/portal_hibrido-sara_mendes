import Providers from "./providers";
import "./globals.css";

export const metadata = { title: "Portal de Comunicados do IFMS" };

export default function LayoutRaiz({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}