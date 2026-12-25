import Image from "next/image";
import { Band, Heading } from "~/components/axium/case-producto/case-band";
import { Aparece } from "~/components/axium/case-producto/case-producto";

/**
 * Signature of the Redes VIP case: each plan of the real page, in its own colour, and the WhatsApp message its button
 * writes. The three messages are the literal ones of the live site (2026-12-25), so they stay in Spanish.
 */

export type PlanId = "home" | "duos" | "gamer";

export type PlanToMessageCopy = {
  title: string;
  body: string;
  plans: Record<PlanId, { title: string; body: string; alt: string }>;
};

const PLANS: { id: PlanId; tile: string; name: string; price: string }[] = [
  {
    id: "home",
    tile: "bg-(--client-cyan)",
    name: "Internet Hogar",
    price: "desde S/\u00a050",
  },
  {
    id: "duos",
    tile: "bg-(--client-magenta)",
    name: "Dúo VIP (Internet + TV)",
    price: "desde S/\u00a060",
  },
  {
    id: "gamer",
    tile: "bg-(--client-violet)",
    name: "Gamer VIP (IP pública fija)",
    price: "desde S/\u00a0100",
  },
];

export function PlanToMessage({
  c,
  img,
}: {
  c: PlanToMessageCopy;
  img: string;
}) {
  return (
    <Band tone="light" className="overflow-hidden bg-white">
      <Heading
        tone="light"
        title={c.title}
        body={c.body}
        className="max-w-2xl"
      />
      <ul className="-mx-(--sangria) mt-12 flex snap-x gap-4 overflow-x-auto px-(--sangria) [scroll-padding-inline:var(--sangria)] [scrollbar-width:none] md:mt-16 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:px-0">
        {PLANS.map((plan, i) => (
          <li
            key={plan.id}
            className="w-[84%] max-w-sm shrink-0 snap-start lg:w-auto lg:max-w-none"
          >
            <div
              className={`rounded-card px-5 pt-8 pb-6 md:px-8 md:pt-10 md:pb-8 ${plan.tile}`}
            >
              <Aparece retraso={i * 0.08}>
                <Image
                  src={`${img}/plan-${plan.id}.webp`}
                  alt={c.plans[plan.id].alt}
                  width={712}
                  height={1112}
                  quality={90}
                  sizes="(min-width: 1024px) 26vw, 330px"
                  className="mx-auto h-auto w-[86%] rounded-card"
                />
              </Aparece>
              {/* The button of the card, one step later: what lands in WhatsApp */}
              <Aparece retraso={0.45 + i * 0.12} desde={28}>
                <p
                  lang="es"
                  className="relative -mt-3 ml-auto max-w-[92%] rounded-card rounded-br-none bg-(--client-chat) px-5 py-4 text-copy-sm text-ink shadow-xl"
                >
                  😱 Quiero ser un #ClienteVip 😎 Estoy interesado en el plan{" "}
                  <strong className="font-semibold">{plan.name}</strong>{" "}
                  {plan.price}
                </p>
              </Aparece>
            </div>
            <h3 className="mt-6 text-step-title">{c.plans[plan.id].title}</h3>
            <p className="mt-2 max-w-sm text-copy text-ink/75">
              {c.plans[plan.id].body}
            </p>
          </li>
        ))}
      </ul>
    </Band>
  );
}
