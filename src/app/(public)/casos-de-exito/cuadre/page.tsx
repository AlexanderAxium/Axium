import { JsonLd } from "~/components/StructuredData";
import data from "~/data/cases/cuadre.json";
import { metaCaso } from "~/lib/seo";
import { esquemaCaso } from "~/lib/structured-data";
import CuadreContent from "./CuadreContent";

export const metadata = metaCaso("cuadre", data);

export default function CuadrePage() {
  return (
    <>
      <JsonLd datos={esquemaCaso("cuadre", data)} />
      <CuadreContent />
    </>
  );
}
