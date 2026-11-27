"use client";

import { motion } from "motion/react";
import type { Ref } from "react";
import { campaign } from "@/config/campaign";
import { trackVipClick, type VipClickSource } from "@/lib/track";

type Props = {
  label: string;
  source: VipClickSource;
  variant?: "principal" | "fixo";
  className?: string;
  ref?: Ref<HTMLAnchorElement>;
};

export function VipButton({ label, source, variant = "principal", className = "", ref }: Props) {
  const url = campaign.vipGroupUrl.trim();
  const compact = variant === "fixo";

  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    // Mantém o comportamento nativo para abrir em nova aba (Ctrl/Cmd + clique)
    if (url && (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0)) {
      trackVipClick(source, () => {});
      return;
    }
    event.preventDefault();
    if (!url) {
      console.warn("[Prime] Link do grupo VIP ainda não configurado em src/config/campaign.ts");
      return;
    }
    trackVipClick(source, () => {
      window.location.href = url;
    });
  }

  return (
    <motion.a
      ref={ref}
      href={url || undefined}
      role={url ? undefined : "link"}
      aria-disabled={url ? undefined : true}
      tabIndex={0}
      rel="noopener"
      onClick={handleClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className={[
        "group relative isolate inline-flex w-full cursor-pointer items-center rounded-full text-vinho-escuro",
        "bg-[linear-gradient(180deg,#fcf5ec_0%,#eedfca_100%)] ring-1 ring-white/60",
        "shadow-[0_14px_40px_-14px_rgba(45,14,5,0.75),inset_0_1px_0_rgba(255,255,255,0.9)]",
        "transition-shadow duration-500 hover:shadow-[0_18px_50px_-12px_rgba(225,181,136,0.65),inset_0_1px_0_rgba(255,255,255,0.9)]",
        "outline-none focus-visible:ring-2 focus-visible:ring-ouro focus-visible:ring-offset-2 focus-visible:ring-offset-terra",
        compact ? "gap-3 py-1.5 pl-1.5 pr-5" : "gap-3 py-2.5 pl-2.5 pr-6 sm:gap-4",
        className,
      ].join(" ")}
    >
      <span
        className={[
          "grid shrink-0 place-items-center rounded-full border border-vinho-escuro/20 bg-white/40",
          "transition-colors duration-500 group-hover:border-vinho-escuro/40",
          compact ? "size-9" : "size-11",
        ].join(" ")}
      >
        <WhatsAppIcon className={compact ? "size-[17px]" : "size-5"} />
      </span>
      <span
        className={[
          "flex-1 text-left font-sans font-medium uppercase leading-tight",
          compact ? "text-[12px] tracking-[0.14em]" : "text-[12px] tracking-[0.08em] min-[360px]:text-[12.5px] min-[360px]:tracking-[0.12em] min-[400px]:text-[13px] min-[400px]:tracking-[0.15em]",
        ].join(" ")}
      >
        {label}
      </span>
      <svg
        viewBox="0 0 28 12"
        aria-hidden="true"
        className={["h-3 w-7 shrink-0 transition-transform duration-500 ease-out group-hover:translate-x-1", compact ? "" : "hidden min-[400px]:block"].join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M0 6h26M21 1l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="brilho" aria-hidden="true" />
    </motion.a>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}
