import { JsonLd } from "~/components/StructuredData";
import data from "~/data/cases/estrategiags.json";
import { metaCaso } from "~/lib/seo";
import { esquemaCaso } from "~/lib/structured-data";
import EstrategiagsContent from "./EstrategiagsContent";

export const metadata = metaCaso("estrategiags", data);

export default function EstrategiagsPage() {
  return (
    <>
      <JsonLd datos={esquemaCaso("estrategiags", data)} />
      <EstrategiagsContent />
    </>
  );
}
