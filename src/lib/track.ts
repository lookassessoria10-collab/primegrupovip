import { campaign } from "@/config/campaign";

type Fbq = (...args: unknown[]) => void;
type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: Fbq;
    gtag?: Gtag;
    dataLayer?: unknown[];
  }
}

export type VipClickSource = "principal" | "fixo";

/**
 * Registra o clique no botão do grupo VIP.
 * - dataLayer (Google Tag Manager), se existir
 * - Meta Pixel (fbq), se carregado
 * - Google Analytics 4 (gtag), se carregado
 *
 * Executa `done` assim que os envios forem confirmados ou após um curto
 * limite de tempo — o visitante nunca fica esperando.
 */
export function trackVipClick(source: VipClickSource, done: () => void) {
  const { metaEvent, gaEvent, groupId } = campaign.analytics;
  const params = { group_id: groupId, button_position: source };

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    done();
  };

  const hasTracker = typeof window.fbq === "function" || typeof window.gtag === "function";

  try {
    window.dataLayer?.push({ event: gaEvent, ...params });
  } catch {}

  try {
    window.fbq?.("track", metaEvent, { content_name: groupId, content_category: source });
  } catch {}

  try {
    window.gtag?.("event", gaEvent, {
      ...params,
      transport_type: "beacon",
      event_callback: finish,
    });
  } catch {}

  if (process.env.NODE_ENV !== "production") {
    console.info(`[rastreamento] ${gaEvent}`, params);
  }

  if (!hasTracker) finish();
  else window.setTimeout(finish, 350);
}
