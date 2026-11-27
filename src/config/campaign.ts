/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURAÇÃO DA CAMPANHA — Prime Esthetics Salvador
 *  Todos os textos, links e datas da página ficam neste arquivo.
 * ─────────────────────────────────────────────────────────────
 */

export const campaign = {
  /**
   * Link de convite do grupo VIP no WhatsApp.
   * Ex.: "https://chat.whatsapp.com/XXXXXXXXXXXXXXX"
   * Enquanto estiver vazio, o botão não leva a nenhum destino.
   */
  vipGroupUrl: "https://chat.whatsapp.com/JzQ8E0T3Qm3InNVqMyhBoa?s=cl&p=a&iam=2",

  /** Endereço público da página (usado nas prévias de compartilhamento). */
  siteUrl: "",

  /** Título e descrição exibidos na aba e nas prévias do WhatsApp/Instagram. */
  seo: {
    title: "Você ganhou 1 ml de Skinbooster PHD | Prime Esthetics Salvador",
    description:
      "Um presente especial para quem acompanha a Prime Salvador. Entre no grupo VIP e saiba como resgatar até 30/11.",
  },

  /** Seção 01 — Abertura */
  hero: {
    kicker: "Um presente da Prime Salvador",
    titleLines: ["Você", "ganhou"],
    benefit: "1 ml de Skinbooster PHD",
    description: "Um presente especial para quem acompanha a Prime Salvador.",
    validity: "Resgate até 30/11",
    scrollHint: "Saiba como resgatar",
    /** Foto: substitua o arquivo public/images/hero.jpg mantendo o nome. */
    imageAlt: "Retrato da campanha Skinbooster PHD da Prime Esthetics Salvador",
  },

  /** Seção 02 — Convite para o grupo VIP */
  invite: {
    /** [parte em romano, parte em itálico dourado] */
    title: ["Quer saber como", "resgatar seu presente?"],
    text: "Entre no grupo VIP da Prime Salvador e saiba como resgatar seu Skinbooster PHD. Aproveite também para acompanhar nossas novidades e condições especiais.",
    buttonLabel: "Quero entrar no grupo VIP",
    note: "Grupo oficial da Prime Esthetics Salvador.",
  },

  /** Botão fixo exibido quando o botão principal sai da tela */
  stickyButtonLabel: "Entrar no grupo VIP",

  /** Seção 03 — Encerramento */
  terms:
    "Válido até 30/11 para pacientes da Prime Salvador, mediante agendamento. Resgate pelo WhatsApp da clínica, sujeito à avaliação profissional e indicação do procedimento.",

  /** Data de validade (fim do dia, horário de Salvador). Usada apenas como referência técnica. */
  validUntil: "2026-11-30T23:59:59-03:00",

  /**
   * Rastreamento do clique no botão do grupo VIP.
   * Os IDs ficam vazios até a integração. Quando preenchidos, os scripts
   * do Meta Pixel e do Google Analytics 4 são carregados automaticamente.
   */
  analytics: {
    metaPixelId: "",
    ga4MeasurementId: "",
    /** Evento padrão do Meta enviado no clique. */
    metaEvent: "Lead",
    /** Evento enviado ao GA4 e ao dataLayer (Google Tag Manager). */
    gaEvent: "join_group",
    /** Identificador do grupo enviado junto ao evento. */
    groupId: "grupo_vip_prime_salvador",
  },
} as const;

export type Campaign = typeof campaign;
