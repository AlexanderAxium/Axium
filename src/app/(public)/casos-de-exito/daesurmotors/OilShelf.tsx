import Image from "next/image";
import { Band, Heading } from "~/components/axium/case-producto/case-band";
import { Aparece } from "~/components/axium/case-producto/case-producto";

/**
 * The oils of the store sorted by viscosity, which is how the workshop chooses them. Each bottle is the store's own
 * photo; the ones of four and five litres are drawn taller than the ones of one litre.
 */

export type OilShelfCopy = { title: string; body: string };

type Bottle = { file: string; width: number; alt: string; big?: boolean };

const SHELVES: { grade: string; bottles: Bottle[] }[] = [
  {
    grade: "5W-30",
    bottles: [
      { file: "5w30-mobil-1", width: 193, alt: "Mobil Super 5W-30, 1 L" },
      {
        file: "5w30-toptec-1",
        width: 317,
        alt: "Liqui Moly Top Tec 4200, 1 L",
      },
      {
        file: "5w30-special",
        width: 363,
        alt: "Liqui Moly Special Tec AA, 4 L",
        big: true,
      },
      {
        file: "5w30-mobil-4",
        width: 294,
        alt: "Mobil Super 5W-30, 4 L",
        big: true,
      },
      {
        file: "5w30-toptec-5",
        width: 308,
        alt: "Liqui Moly Top Tec 4200, 5 L",
        big: true,
      },
    ],
  },
  {
    grade: "10W-30",
    bottles: [
      { file: "10w30-vistony", width: 223, alt: "Vistony S210, 1 L" },
      { file: "10w30-mobil", width: 203, alt: "Mobil Super 10W-30, 1 L" },
    ],
  },
  {
    grade: "10W-40",
    bottles: [
      { file: "10w40-liqui-1", width: 320, alt: "Liqui Moly Leichtlauf, 1 L" },
      {
        file: "10w40-liqui-5",
        width: 310,
        alt: "Liqui Moly Leichtlauf, 5 L",
        big: true,
      },
    ],
  },
  {
    grade: "15W-40",
    bottles: [{ file: "15w40-delvac", width: 187, alt: "Mobil Delvac, 1 L" }],
  },
  {
    grade: "20W-50",
    bottles: [{ file: "20w50-vistony", width: 218, alt: "Vistony Blindax" }],
  },
];

export function OilShelf({ c, img }: { c: OilShelfCopy; img: string }) {
  return (
    <Band tone="light" className="bg-(--client-paper)">
      <Heading
        tone="light"
        title={c.title}
        body={c.body}
        className="max-w-2xl"
      />
      <ul className="mt-12 md:mt-16">
        {SHELVES.map(({ grade, bottles }) => (
          <li key={grade} className="border-ink/80 border-b-2">
            <Aparece className="flex flex-wrap items-end justify-between gap-x-2 pt-8 md:pt-10">
              <h3 className="whitespace-nowrap pb-3 text-metric tabular-nums md:pb-5">
                {grade}
              </h3>
              <div className="ml-auto flex items-end gap-1.5 md:gap-4 xl:gap-6">
                {bottles.map((b) => (
                  <Image
                    key={b.file}
                    src={`${img}/oil-${b.file}.webp`}
                    alt={b.alt}
                    width={b.width}
                    height={400}
                    sizes="180px"
                    className={`w-auto mix-blend-multiply ${b.big ? "h-20 md:h-44" : "h-16 md:h-36"}`}
                  />
                ))}
              </div>
            </Aparece>
          </li>
        ))}
      </ul>
    </Band>
  );
}
