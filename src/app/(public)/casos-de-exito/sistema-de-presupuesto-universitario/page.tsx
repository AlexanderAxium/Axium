import { JsonLd } from "~/components/StructuredData";
import data from "~/data/cases/sistema-de-presupuesto-universitario.json";
import { metaCaso } from "~/lib/seo";
import { esquemaCaso } from "~/lib/structured-data";
import UniversityBudgetContent from "./UniversityBudgetContent";

export const metadata = metaCaso("sistema-de-presupuesto-universitario", data);

export default function UniversityBudgetPage() {
  return (
    <>
      <JsonLd
        datos={esquemaCaso("sistema-de-presupuesto-universitario", data)}
      />
      <UniversityBudgetContent />
    </>
  );
}
