import { JsonLd } from "~/components/StructuredData";
import data from "~/data/cases/dakotafit.json";
import { metaCaso } from "~/lib/seo";
import { esquemaCaso } from "~/lib/structured-data";
import DakotafitContent from "./DakotafitContent";

export const metadata = metaCaso("dakotafit", data);

export default function DakotafitPage() {
  return (
    <>
      <JsonLd datos={esquemaCaso("dakotafit", data)} />
      <DakotafitContent />
    </>
  );
}
