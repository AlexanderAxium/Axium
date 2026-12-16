import { JsonLd } from "~/components/StructuredData";
import data from "~/data/cases/dialo.json";
import { metaCaso } from "~/lib/seo";
import { esquemaCaso } from "~/lib/structured-data";
import DialoContent from "./DialoContent";

export const metadata = metaCaso("dialo", data);

export default function DialoPage() {
  return (
    <>
      <JsonLd datos={esquemaCaso("dialo", data)} />
      <DialoContent />
    </>
  );
}
