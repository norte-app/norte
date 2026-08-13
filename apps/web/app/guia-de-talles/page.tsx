import type { Metadata } from "next";

import { StaticPage } from "@/components/content/StaticPage";

export const metadata: Metadata = {
  title: "Guía de talles",
  description: "Medidas aproximadas de pecho para prendas NORTE.",
};

export default function GuiaDeTallesPage() {
  return (
    <StaticPage
      title="Guía de talles"
      lead="Medidas de pecho aproximadas. Si estás entre dos talles, elegí el más holgado."
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[18rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-surface-muted border-b">
              <th className="py-2 pr-4 font-semibold">Talle</th>
              <th className="py-2 font-semibold">Pecho</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-surface-muted border-b">
              <td className="py-2 pr-4">S</td>
              <td className="py-2">86–90 cm</td>
            </tr>
            <tr className="border-surface-muted border-b">
              <td className="py-2 pr-4">M</td>
              <td className="py-2">90–96 cm</td>
            </tr>
            <tr className="border-surface-muted border-b">
              <td className="py-2 pr-4">L</td>
              <td className="py-2">96–102 cm</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">XL</td>
              <td className="py-2">102–110 cm</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Los accesorios (gorros, totes) son talle único. Si tenés dudas, mirá la
        descripción de cada prenda o escribinos antes de comprar.
      </p>
    </StaticPage>
  );
}
