import type { CaseProductoProps } from "~/components/axium/case-producto/case-producto";
import type { StoryLang } from "~/components/axium/case-story/case-story";
import type { MonthBarCopy } from "./MonthBar";

type Block = { title: string; body: string };
export type StepId = "income" | "fixed" | "today";

export type Copy = {
  titulo: string;
  heroeAlt: string;
  meta: CaseProductoProps["meta"];
  challenge: Block;
  month: MonthBarCopy;
  steps: Block & { items: Record<StepId, Block & { alt: string }> };
  week: Block & { limit: string; chart: string; after: string; alt: string };
  summary: Block & { alt: string; breakdown: string; save: string };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

export const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "Tus finanzas en tres pasos, sin crear\u00a0cuenta",
    heroeAlt:
      "Un celular con la portada de Q-Control sale de una billetera de cuero lila: Entiende tu dinero, toma el control",
    meta: {
      tipologia: ["Tipología", ["App web", "Landing"]],
      industria: ["Industria", "Finanzas personales"],
      anio: ["Año", "2026"],
      servicios: ["Servicios", ["Diseño UX/UI", "Desarrollo web"]],
      entregables: [
        "Entregables",
        ["Landing", "Registro en tres pasos", "Resumen del mes"],
      ],
      vivo: [
        "En vivo",
        "qcontrol.qintitec.com.pe",
        "https://qcontrol.qintitec.com.pe",
      ],
    },
    challenge: {
      title: "El reto",
      body: "Un presupuesto suele empezar con un formulario largo, una cuenta nueva y la conexión con el banco. Mucha gente lo deja antes de ver un solo número. Q-\u2060Control, de Qinti Tec, promete lo contrario: cinco minutos, sin cuenta y sin\u00a0tarjeta.",
    },
    month: {
      title: "¿Cuánto te queda este\u00a0mes?",
      body: "Marca lo que pagas todos los meses. Es la misma cuenta que hace la app en sus dos primeros\u00a0pasos.",
      income: "Ingreso del mes",
      pick: "Gastos fijos",
      left: "Te quedan",
      week: "Para gastar por semana",
      goal: "Una meta de S/\u00a07,000",
      months: "en {n} meses",
      note: "Montos de ejemplo. La app divide el mes entre 4.33\u00a0semanas.",
      names: {
        rent: "Alquiler",
        internet: "Internet",
        power: "Luz",
        water: "Agua",
        streaming: "Streaming",
        insurance: "Seguro",
        phone: "Teléfono",
        gym: "Gimnasio",
      },
    },
    steps: {
      title: "Solo lo que sabes de\u00a0memoria",
      body: "Tres pantallas cortas. Ninguna pide conectar el\u00a0banco.",
      items: {
        income: {
          title: "Cuánto entra",
          body: "El ingreso, el saldo de hoy y las cuentas que usas.",
          alt: "Paso 1 de la app: ingreso mensual de S/ 3,200, saldo actual de S/ 2,400 y las cuentas BCP e Interbank",
        },
        fixed: {
          title: "Qué se va siempre",
          body: "Ocho gastos comunes para marcar, y uno propio si falta.",
          alt: "Paso 2 de la app: Alquiler S/ 1,100, Internet S/ 89 y Luz S/ 49 ya agregados",
        },
        today: {
          title: "Qué gastaste hoy",
          body: "El monto, una de siete categorías y la cuenta de donde salió.",
          alt: "Paso 3 de la app: siete categorías de gasto y la lista de los gastos de hoy",
        },
      },
    },
    week: {
      title: "S/\u00a088 hoy son S/\u00a0616 en la\u00a0semana",
      body: "El tercer paso repite el gasto de hoy durante siete días y lo compara con lo que te queda para la\u00a0semana.",
      limit: "Límite: S/\u00a0453",
      chart:
        "Siete días de S/ 88 suman S/ 616. El límite de la semana, S/ 453, se pasa el sexto día.",
      after:
        "A ese ritmo, el límite se pasa el sexto día. La app lo avisa el\u00a0primero.",
      alt: "El aviso de la app en rojo: a este ritmo gastarás S/ 616 esta semana, tu límite semanal es S/ 453.12",
    },
    summary: {
      title: "El registro va al\u00a0final",
      body: "Antes aparece el resumen completo: lo disponible, los meses para la meta y en qué se fue el dinero. Registrarse sirve para guardarlo, no para\u00a0verlo.",
      alt: "El resumen en un celular sobre cuero lila: disponible del mes S/ 1,962 y cuatro meses para la meta",
      breakdown:
        "El desglose por categoría: Supermercado S/ 64, Comida S/ 18 y Transporte S/ 6",
      save: "El último botón de la app: Crear cuenta y guardar mi plan",
    },
    cta: {
      titulo: "¿Tu registro pide demasiado al\u00a0inicio?",
      texto:
        "Lo rediseñamos para que la primera respuesta llegue antes que el\u00a0formulario.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "Q-Control está en línea y se usa desde el navegador, sin instalar\u00a0nada.",
      cifras: [
        { valor: "3", texto: "pasos hasta ver el resumen" },
        { valor: "0", texto: "cuentas que crear para empezar" },
        { valor: "8", texto: "gastos fijos listos para marcar" },
      ],
    },
    nextTagline: "Marca y tienda para regalos personalizados",
  },
  en: {
    titulo: "Your finances in three steps, no\u00a0account needed",
    heroeAlt:
      "A phone with the Q-Control home page comes out of a lilac leather wallet: Entiende tu dinero, toma el control",
    meta: {
      tipologia: ["Type", ["Web app", "Landing page"]],
      industria: ["Industry", "Personal finance"],
      anio: ["Year", "2026"],
      servicios: ["Services", ["UX/UI design", "Web development"]],
      entregables: [
        "Deliverables",
        ["Landing page", "Three-step sign-up", "Summary of the month"],
      ],
      vivo: [
        "Live",
        "qcontrol.qintitec.com.pe",
        "https://qcontrol.qintitec.com.pe",
      ],
    },
    challenge: {
      title: "The challenge",
      body: "A budget usually starts with a long form, a new account and a link to the bank. Many people leave before seeing a single number. Q-\u2060Control, by Qinti Tec, promises the opposite: five minutes, no account and no\u00a0card.",
    },
    month: {
      title: "How much is left this\u00a0month?",
      body: "Pick what you pay every month. It is the same sum the app does in its first two\u00a0steps.",
      income: "Income of the month",
      pick: "Fixed expenses",
      left: "You have left",
      week: "To spend per week",
      goal: "A goal of S/\u00a07,000",
      months: "in {n} months",
      note: "Sample amounts, in Peruvian soles. The app divides the month by 4.33\u00a0weeks.",
      names: {
        rent: "Rent",
        internet: "Internet",
        power: "Electricity",
        water: "Water",
        streaming: "Streaming",
        insurance: "Insurance",
        phone: "Phone",
        gym: "Gym",
      },
    },
    steps: {
      title: "Only what you know by\u00a0heart",
      body: "Three short screens. None of them asks to connect the\u00a0bank.",
      items: {
        income: {
          title: "What comes in",
          body: "Income, today's balance and the accounts you use.",
          alt: "Step 1 of the app: monthly income of S/ 3,200, current balance of S/ 2,400 and the BCP and Interbank accounts",
        },
        fixed: {
          title: "What always goes out",
          body: "Eight common expenses to tick, and your own if one is missing.",
          alt: "Step 2 of the app: rent S/ 1,100, internet S/ 89 and electricity S/ 49 already added",
        },
        today: {
          title: "What you spent today",
          body: "The amount, one of seven categories and the account it came from.",
          alt: "Step 3 of the app: seven spending categories and the list of today's expenses",
        },
      },
    },
    week: {
      title: "S/\u00a088 today is S/\u00a0616 by the end of the\u00a0week",
      body: "The third step repeats today's spending for seven days and compares it with what you have left for the\u00a0week.",
      limit: "Limit: S/\u00a0453",
      chart:
        "Seven days of S/ 88 add up to S/ 616. The limit of the week, S/ 453, is passed on the sixth day.",
      after:
        "At that pace the limit is passed on the sixth day. The app says so on the\u00a0first.",
      alt: "The app's warning in red: at this pace you will spend S/ 616 this week, your weekly limit is S/ 453.12",
    },
    summary: {
      title: "Signing up comes\u00a0last",
      body: "Before it comes the whole summary: what is available, the months to the goal and where the money went. Signing up is for saving it, not for seeing\u00a0it.",
      alt: "The summary on a phone over lilac leather: S/ 1,962 available this month and four months to the goal",
      breakdown:
        "The breakdown by category: Supermarket S/ 64, Food S/ 18 and Transport S/ 6",
      save: "The last button of the app: create an account and save my plan",
    },
    cta: {
      titulo: "Does your sign-up ask for too much, too\u00a0soon?",
      texto:
        "We redesign it so that the first answer comes before the\u00a0form.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "Q-Control is live and runs in the browser, with nothing to\u00a0install.",
      cifras: [
        { valor: "3", texto: "steps to see the summary" },
        { valor: "0", texto: "accounts to create to get started" },
        { valor: "8", texto: "fixed expenses ready to tick" },
      ],
    },
    nextTagline: "Brand and store for personalised gifts",
  },
  pt: {
    titulo: "Suas finanças em três passos, sem criar\u00a0conta",
    heroeAlt:
      "Um celular com a página inicial do Q-Control sai de uma carteira de couro lilás: Entiende tu dinero, toma el control",
    meta: {
      tipologia: ["Tipologia", ["App web", "Landing page"]],
      industria: ["Setor", "Finanças pessoais"],
      anio: ["Ano", "2026"],
      servicios: ["Serviços", ["Design UX/UI", "Desenvolvimento web"]],
      entregables: [
        "Entregáveis",
        ["Landing page", "Cadastro em três passos", "Resumo do mês"],
      ],
      vivo: [
        "No ar",
        "qcontrol.qintitec.com.pe",
        "https://qcontrol.qintitec.com.pe",
      ],
    },
    challenge: {
      title: "O desafio",
      body: "Um orçamento costuma começar com um formulário longo, uma conta nova e a conexão com o banco. Muita gente desiste antes de ver um único número. O Q-\u2060Control, da Qinti Tec, promete o contrário: cinco minutos, sem conta e sem\u00a0cartão.",
    },
    month: {
      title: "Quanto sobra neste\u00a0mês?",
      body: "Marque o que você paga todos os meses. É a mesma conta que o app faz nos seus dois primeiros\u00a0passos.",
      income: "Renda do mês",
      pick: "Gastos fixos",
      left: "Sobram",
      week: "Para gastar por semana",
      goal: "Uma meta de S/\u00a07,000",
      months: "em {n} meses",
      note: "Valores de exemplo, em sóis peruanos. O app divide o mês por 4,33\u00a0semanas.",
      names: {
        rent: "Aluguel",
        internet: "Internet",
        power: "Luz",
        water: "Água",
        streaming: "Streaming",
        insurance: "Seguro",
        phone: "Telefone",
        gym: "Academia",
      },
    },
    steps: {
      title: "Só o que você sabe de\u00a0cor",
      body: "Três telas curtas. Nenhuma pede para conectar o\u00a0banco.",
      items: {
        income: {
          title: "Quanto entra",
          body: "A renda, o saldo de hoje e as contas que você usa.",
          alt: "Passo 1 do app: renda mensal de S/ 3,200, saldo atual de S/ 2,400 e as contas BCP e Interbank",
        },
        fixed: {
          title: "O que sempre sai",
          body: "Oito gastos comuns para marcar, e um seu se faltar.",
          alt: "Passo 2 do app: aluguel S/ 1,100, internet S/ 89 e luz S/ 49 já adicionados",
        },
        today: {
          title: "O que gastou hoje",
          body: "O valor, uma de sete categorias e a conta de onde saiu.",
          alt: "Passo 3 do app: sete categorias de gasto e a lista dos gastos de hoje",
        },
      },
    },
    week: {
      title: "S/\u00a088 hoje são S/\u00a0616 na\u00a0semana",
      body: "O terceiro passo repete o gasto de hoje por sete dias e o compara com o que sobra para a\u00a0semana.",
      limit: "Limite: S/\u00a0453",
      chart:
        "Sete dias de S/ 88 somam S/ 616. O limite da semana, S/ 453, é ultrapassado no sexto dia.",
      after:
        "Nesse ritmo, o limite é ultrapassado no sexto dia. O app avisa no\u00a0primeiro.",
      alt: "O aviso do app em vermelho: nesse ritmo você gastará S/ 616 nesta semana, seu limite semanal é S/ 453.12",
    },
    summary: {
      title: "O cadastro vem no\u00a0final",
      body: "Antes aparece o resumo completo: o disponível, os meses até a meta e para onde foi o dinheiro. O cadastro serve para salvar, não para\u00a0ver.",
      alt: "O resumo em um celular sobre couro lilás: disponível do mês S/ 1,962 e quatro meses até a meta",
      breakdown:
        "O detalhamento por categoria: Supermercado S/ 64, Comida S/ 18 e Transporte S/ 6",
      save: "O último botão do app: criar conta e salvar meu plano",
    },
    cta: {
      titulo: "O seu cadastro pede demais logo no\u00a0início?",
      texto:
        "Nós o redesenhamos para que a primeira resposta chegue antes do\u00a0formulário.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "O Q-Control está no ar e funciona no navegador, sem instalar\u00a0nada.",
      cifras: [
        { valor: "3", texto: "passos até ver o resumo" },
        { valor: "0", texto: "contas a criar para começar" },
        { valor: "8", texto: "gastos fixos prontos para marcar" },
      ],
    },
    nextTagline: "Marca e loja para presentes personalizados",
  },
};
