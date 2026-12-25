import type { CaseProductoProps } from "~/components/axium/case-producto/case-producto";
import type { StoryLang } from "~/components/axium/case-story/case-story";
import type { InvoiceStripCopy } from "./InvoiceStrip";

type Block = { title: string; body: string };
export type NoticeId = "before" | "due" | "after" | "late";

export type Copy = {
  titulo: string;
  heroeAlt: string;
  meta: CaseProductoProps["meta"];
  challenge: Block;
  strip: InvoiceStripCopy;
  notices: Block & { items: Record<NoticeId, Block & { alt: string }> };
  board: Block & { alt: string };
  bank: Block & {
    alt: string;
    formats: Block;
    centers: Block & { alt: string };
  };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

/** The amounts are chained: 33,000 + 18 % = 38,940 · 12 % = 4,672.80 · the rest in three = 11,422.40 */
export const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "La factura ya salió. Falta\u00a0cobrarla",
    heroeAlt:
      "Una mano sostiene contra el cielo una hoja impresa de Fintrace que dice «Cobra lo que facturaste, sin perseguirlo»",
    meta: {
      tipologia: ["Tipología", ["Producto propio en la nube"]],
      industria: ["Industria", "Cobranzas y finanzas"],
      anio: ["Año", "2026"],
      servicios: [
        "Servicios",
        ["Diseño UX/UI", "Desarrollo del sistema", "Desarrollo web"],
      ],
      entregables: [
        "Entregables",
        [
          "Sitio público",
          "Panel para varias empresas",
          "Avisos de cobro por correo",
        ],
      ],
      vivo: [
        "En vivo",
        "Sitio de Fintrace",
        "https://fintrace.app-siclo.online",
      ],
    },
    challenge: {
      title: "El reto",
      body: "Emitir la factura es la parte fácil. Después hay que apartar la detracción, recordar cada fecha, escribirle al cliente y encontrar el abono en el extracto del banco. Fintrace se ocupa de esa segunda parte, y lo construimos entero: el sitio, el acceso y el panel.",
    },
    strip: {
      title: "Una factura se corta en\u00a0cuatro",
      invoice: {
        number: "Factura F001-0241",
        client: "Constructora Andén S.A.C.",
        concept: "Supervisión de obra",
        total: "S/ 38,940.00",
      },
      withholding: {
        rate: "12 %",
        label: "Detracción",
        amount: "S/ 4,672.80",
      },
      toCollect: { label: "Por cobrar", amount: "S/ 34,267.20" },
      instalments: [
        { name: "Cuota 1", date: "15 dic", amount: "11,422.40" },
        { name: "Cuota 2", date: "15 ene", amount: "11,422.40" },
        { name: "Cuota 3", date: "15 feb", amount: "11,422.40" },
      ],
      collected: "Cobrada",
      steps: [
        {
          title: "Entra con su XML",
          body: "Fintrace lee el archivo que la empresa ya emitió y toma de ahí el cliente, el IGV y el total. Nadie los vuelve a escribir.",
          alt: "La factura F001-0241 en el panel, con su cliente, sus fechas y su total",
        },
        {
          title: "Se aparta la detracción",
          body: "En este servicio, el 12 % va a la cuenta del Banco de la Nación. Separarlo desde el inicio evita esperar un dinero que no llegará.",
          alt: "Los montos de la factura con la detracción del 12 % y lo que queda por cobrar",
        },
        {
          title: "El resto tiene fechas",
          body: "Lo que queda por cobrar se reparte en tres cuotas, cada una con su día y su monto.",
          alt: "El plan de cobro con sus tres cuotas, sus fechas y su estado",
        },
        {
          title: "Entra la primera",
          body: "El abono llega en el extracto con el número de la factura. Se anota en ella con su operación y el saldo baja a S/\u00a022,844.80.",
          alt: "Los abonos de la factura: S/\u00a011,422.40 con su número de operación, y un saldo de S/\u00a022,844.80",
        },
      ],
      caption: "Pantallas reales, con datos de ejemplo.",
    },
    notices: {
      title: "Cuatro avisos que nadie tiene que\u00a0escribir",
      body: "El saldo de esa misma factura le llega al cliente por correo. Cuando paga, los avisos paran.",
      items: {
        before: {
          title: "7 días antes",
          body: "Avisa que la fecha se acerca.",
          alt: "Correo que recuerda que la factura F001-0241 vencerá próximamente, con el saldo de S/\u00a022,844.80",
        },
        due: {
          title: "El día que vence",
          body: "Recuerda que es hoy.",
          alt: "Correo que recuerda que la factura F001-0241 vence el día de hoy",
        },
        after: {
          title: "2 días después",
          body: "Informa que quedó pendiente.",
          alt: "Correo que informa que la factura F001-0241 se encuentra vencida y pendiente de pago",
        },
        late: {
          title: "7 días después",
          body: "Pide pagar o conversar.",
          alt: "Correo que pide regularizar el pago de la factura F001-0241 o comunicarse para coordinar",
        },
      },
    },
    board: {
      title: "Quién debe, cuánto y desde\u00a0cuándo",
      body: "La primera pantalla del día junta todas las facturas: lo que está por cobrar, lo vencido y lo que vence en los próximos siete días.",
      alt: "El tablero de cuentas por cobrar de Fintrace, con lo pendiente, lo vencido y lo que vence esta semana",
    },
    bank: {
      title: "El banco y las compras también\u00a0cuadran",
      body: "Con los proveedores pasa lo mismo al revés. Fintrace cruza cada pago del extracto con su compra por el número de operación, y una persona confirma.",
      alt: "La ventana que propone qué movimiento del banco corresponde a cada compra",
      formats: {
        title: "El archivo tal como lo da el banco",
        body: "PDF, Excel o CSV, sin copiar una fila.",
      },
      centers: {
        title: "Cada compra, en su obra",
        body: "Con su cuenta contable y su centro de costo.",
        alt: "La imputación de una compra a su cuenta contable y su centro de costo",
      },
    },
    cta: {
      titulo: "¿Facturas a tiempo y cobras\u00a0tarde?",
      texto:
        "Construimos el sistema que sigue cada factura hasta que entra el dinero.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "Fintrace está en línea. Varias empresas trabajan sobre la misma plataforma, cada una con sus datos, su equipo y sus permisos.",
      cifras: [
        { valor: "4", texto: "avisos de cobro por factura, que salen solos" },
        { valor: "3", texto: "formatos de extracto: PDF, Excel y CSV" },
        { valor: "2", texto: "monedas, soles y dólares, sin mezclarse" },
      ],
    },
    nextTagline: "Planes de fibra óptica que se eligen de un vistazo",
  },
  en: {
    titulo: "The invoice is out. Now collect\u00a0it",
    heroeAlt:
      "A hand holds a printed Fintrace sheet against the sky; in Spanish it reads “Collect what you invoiced, without chasing it”",
    meta: {
      tipologia: ["Typology", ["Cloud product"]],
      industria: ["Industry", "Collections and finance"],
      anio: ["Year", "2026"],
      servicios: [
        "Services",
        ["UX/UI design", "System development", "Web development"],
      ],
      entregables: [
        "Deliverables",
        [
          "Public site",
          "Panel for several companies",
          "Payment reminders by email",
        ],
      ],
      vivo: ["Live", "Fintrace website", "https://fintrace.app-siclo.online"],
    },
    challenge: {
      title: "The challenge",
      body: "Issuing the invoice is the easy part. Then someone has to set the tax withholding aside, remember every date, write to the client and find the deposit in the bank statement. Fintrace takes care of that second part, and we built all of it: the site, the sign-in and the panel.",
    },
    strip: {
      title: "One invoice is cut into\u00a0four",
      invoice: {
        number: "Invoice F001-0241",
        client: "Constructora Andén S.A.C.",
        concept: "Construction supervision",
        total: "S/ 38,940.00",
      },
      withholding: {
        rate: "12%",
        label: "Withholding",
        amount: "S/ 4,672.80",
      },
      toCollect: { label: "To collect", amount: "S/ 34,267.20" },
      instalments: [
        { name: "Part 1", date: "Dec 15", amount: "11,422.40" },
        { name: "Part 2", date: "Jan 15", amount: "11,422.40" },
        { name: "Part 3", date: "Feb 15", amount: "11,422.40" },
      ],
      collected: "Paid",
      steps: [
        {
          title: "It comes in with its XML",
          body: "Fintrace reads the file the company already issued and takes the client, the tax and the total from it. Nobody types them again.",
          alt: "Invoice F001-0241 in the panel, with its client, its dates and its total",
        },
        {
          title: "The withholding is set aside",
          body: "For this service, Peru sends 12% to a tax account at the state bank. Set apart from the start, nobody waits for it.",
          alt: "The amounts of the invoice with the 12% withholding and what is left to collect",
        },
        {
          title: "The rest has dates",
          body: "What is left to collect is split into three instalments, each with its day and its amount.",
          alt: "The collection plan with its three instalments, their dates and their status",
        },
        {
          title: "The first one comes in",
          body: "The deposit shows up in the statement with the invoice number. It is recorded on the invoice with its operation, and the balance drops to S/\u00a022,844.80.",
          alt: "The payments of the invoice: S/\u00a011,422.40 with its operation number, and a balance of S/\u00a022,844.80",
        },
      ],
      caption: "Real screens in Spanish, with sample data.",
    },
    notices: {
      title: "Four reminders nobody has to\u00a0write",
      body: "The client gets the balance of that same invoice by email. Once it is paid, the reminders stop.",
      items: {
        before: {
          title: "7 days before",
          body: "It says the date is close.",
          alt: "Email saying that invoice F001-0241 is due soon, with a balance of S/\u00a022,844.80",
        },
        due: {
          title: "The day it is due",
          body: "It says it is today.",
          alt: "Email saying that invoice F001-0241 is due today",
        },
        after: {
          title: "2 days after",
          body: "It says the payment is pending.",
          alt: "Email saying that invoice F001-0241 is overdue and pending payment",
        },
        late: {
          title: "7 days after",
          body: "It asks to pay or to talk.",
          alt: "Email asking to settle invoice F001-0241 or get in touch",
        },
      },
    },
    board: {
      title: "Who owes, how much and since\u00a0when",
      body: "The first screen of the day brings every invoice together: what is still to collect, what is overdue and what is due in the next seven days.",
      alt: "The receivables board of Fintrace, with what is outstanding, overdue and due this week",
    },
    bank: {
      title: "The bank and the purchases match\u00a0too",
      body: "With suppliers it is the same story in reverse. Fintrace matches every payment in the statement with its purchase by operation number, and a person confirms.",
      alt: "The window that suggests which bank movement belongs to each purchase",
      formats: {
        title: "The file just as the bank gives it",
        body: "PDF, Excel or CSV, without copying a row.",
      },
      centers: {
        title: "Every purchase, on its project",
        body: "With its ledger account and its cost centre.",
        alt: "A purchase assigned to its ledger account and its cost centre",
      },
    },
    cta: {
      titulo: "Invoicing on time, getting paid\u00a0late?",
      texto:
        "We build the system that follows every invoice until the money is in.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "Fintrace is live. Several companies work on the same platform, each with its own data, team and permissions.",
      cifras: [
        { valor: "4", texto: "reminders per invoice, sent on their own" },
        { valor: "3", texto: "statement formats: PDF, Excel and CSV" },
        { valor: "2", texto: "currencies, soles and dollars, never mixed" },
      ],
    },
    nextTagline: "Fibre-optic plans you can pick at a glance",
  },
  pt: {
    titulo: "A fatura já saiu. Falta\u00a0receber",
    heroeAlt:
      "Uma mão segura contra o céu uma folha impressa da Fintrace que diz, em espanhol, “Receba o que você faturou, sem correr atrás”",
    meta: {
      tipologia: ["Tipologia", ["Produto na nuvem"]],
      industria: ["Setor", "Cobranças e finanças"],
      anio: ["Ano", "2026"],
      servicios: [
        "Serviços",
        ["Design UX/UI", "Desenvolvimento do sistema", "Desenvolvimento web"],
      ],
      entregables: [
        "Entregas",
        [
          "Site público",
          "Painel para várias empresas",
          "Avisos de cobrança por e-mail",
        ],
      ],
      vivo: ["No ar", "Site da Fintrace", "https://fintrace.app-siclo.online"],
    },
    challenge: {
      title: "O desafio",
      body: "Emitir a fatura é a parte fácil. Depois é preciso separar a retenção, lembrar cada data, escrever para o cliente e achar o depósito no extrato do banco. A Fintrace cuida dessa segunda parte, e nós a construímos inteira: o site, o acesso e o painel.",
    },
    strip: {
      title: "Uma fatura se corta em\u00a0quatro",
      invoice: {
        number: "Fatura F001-0241",
        client: "Constructora Andén S.A.C.",
        concept: "Supervisão de obra",
        total: "S/ 38,940.00",
      },
      withholding: {
        rate: "12%",
        label: "Retenção",
        amount: "S/ 4,672.80",
      },
      toCollect: { label: "A receber", amount: "S/ 34,267.20" },
      instalments: [
        { name: "Parcela 1", date: "15 dez", amount: "11,422.40" },
        { name: "Parcela 2", date: "15 jan", amount: "11,422.40" },
        { name: "Parcela 3", date: "15 fev", amount: "11,422.40" },
      ],
      collected: "Paga",
      steps: [
        {
          title: "Entra com o seu XML",
          body: "A Fintrace lê o arquivo que a empresa já emitiu e tira dali o cliente, o imposto e o total. Ninguém digita de novo.",
          alt: "A fatura F001-0241 no painel, com o cliente, as datas e o total",
        },
        {
          title: "A retenção é separada",
          body: "Neste serviço, 12% vai para uma conta de impostos no banco estatal. Separar desde o início evita esperar um dinheiro que não chegará.",
          alt: "Os valores da fatura com a retenção de 12% e o que falta receber",
        },
        {
          title: "O resto tem datas",
          body: "O que falta receber se divide em três parcelas, cada uma com o seu dia e o seu valor.",
          alt: "O plano de cobrança com as três parcelas, as datas e o estado",
        },
        {
          title: "Entra a primeira",
          body: "O depósito chega no extrato com o número da fatura. É anotado nela com a sua operação, e o saldo cai para S/\u00a022,844.80.",
          alt: "Os pagamentos da fatura: S/\u00a011,422.40 com o número da operação, e um saldo de S/\u00a022,844.80",
        },
      ],
      caption: "Telas reais, em espanhol, com dados de exemplo.",
    },
    notices: {
      title: "Quatro avisos que ninguém precisa\u00a0escrever",
      body: "O cliente recebe por e-mail o saldo dessa mesma fatura. Quando paga, os avisos param.",
      items: {
        before: {
          title: "7 dias antes",
          body: "Avisa que a data está perto.",
          alt: "E-mail que avisa que a fatura F001-0241 vence em breve, com o saldo de S/\u00a022,844.80",
        },
        due: {
          title: "No dia do vencimento",
          body: "Lembra que é hoje.",
          alt: "E-mail que lembra que a fatura F001-0241 vence hoje",
        },
        after: {
          title: "2 dias depois",
          body: "Informa que ficou pendente.",
          alt: "E-mail que informa que a fatura F001-0241 está vencida e pendente",
        },
        late: {
          title: "7 dias depois",
          body: "Pede para pagar ou conversar.",
          alt: "E-mail que pede para regularizar a fatura F001-0241 ou entrar em contato",
        },
      },
    },
    board: {
      title: "Quem deve, quanto e desde\u00a0quando",
      body: "A primeira tela do dia reúne todas as faturas: o que falta receber, o vencido e o que vence nos próximos sete dias.",
      alt: "O painel de contas a receber da Fintrace, com o pendente, o vencido e o que vence nesta semana",
    },
    bank: {
      title: "O banco e as compras também\u00a0batem",
      body: "Com os fornecedores é a mesma história ao contrário. A Fintrace cruza cada pagamento do extrato com a sua compra pelo número da operação, e uma pessoa confirma.",
      alt: "A janela que sugere qual movimento do banco corresponde a cada compra",
      formats: {
        title: "O arquivo como o banco entrega",
        body: "PDF, Excel ou CSV, sem copiar uma linha.",
      },
      centers: {
        title: "Cada compra, na sua obra",
        body: "Com a conta contábil e o centro de custo.",
        alt: "Uma compra atribuída à conta contábil e ao centro de custo",
      },
    },
    cta: {
      titulo: "Fatura em dia e recebe\u00a0tarde?",
      texto:
        "Construímos o sistema que segue cada fatura até o dinheiro entrar.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "A Fintrace está no ar. Várias empresas trabalham na mesma plataforma, cada uma com os seus dados, a sua equipe e as suas permissões.",
      cifras: [
        { valor: "4", texto: "avisos por fatura, enviados sozinhos" },
        { valor: "3", texto: "formatos de extrato: PDF, Excel e CSV" },
        { valor: "2", texto: "moedas, soles e dólares, sem se misturar" },
      ],
    },
    nextTagline: "Planos de fibra óptica escolhidos num relance",
  },
};
