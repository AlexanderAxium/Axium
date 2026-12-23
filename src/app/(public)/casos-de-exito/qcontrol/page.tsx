import { JsonLd } from "~/components/StructuredData";
import data from "~/data/cases/qcontrol.json";
import { metaCaso } from "~/lib/seo";
import { esquemaCaso } from "~/lib/structured-data";
import QcontrolContent from "./QcontrolContent";

export const metadata = metaCaso("qcontrol", data);

export default function QcontrolPage() {
  return (
    <>
      <JsonLd datos={esquemaCaso("qcontrol", data)} />
      <QcontrolContent />
    </>
  );
}
