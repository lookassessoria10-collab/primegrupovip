"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Grafismo em linhas finas inspirado nas pétalas do símbolo Prime,
 * usado como elemento decorativo (como nas peças de Stories).
 * O logotipo oficial é sempre exibido a partir dos arquivos originais.
 */
const PETAL = "M -3 -3 C -3 -44 -20 -62 -62 -62 C -62 -20 -44 -3 -3 -3 Z";
const LEAF = "M 0 -52 C 7 -60 7 -70 0 -82 C -7 -70 -7 -60 0 -52 Z";

type Props = {
  className?: string;
  delay?: number;
  duration?: number;
  strokeWidth?: number;
  /** Desenha quando entra na tela em vez de ao carregar */
  onView?: boolean;
  rotate?: boolean;
};

export function Ornament({
  className,
  delay = 0.2,
  duration = 3.2,
  strokeWidth = 0.5,
  onView = false,
  rotate = false,
}: Props) {
  const reduce = useReducedMotion();
  const shapes = [0, 90, 180, 270].flatMap((angle, i) => [
    { d: PETAL, angle, key: `p${i}` },
    { d: LEAF, angle, key: `l${i}` },
  ]);

  const target = { pathLength: 1, opacity: 1 };
  const animateProps = onView
    ? { whileInView: target, viewport: { once: true, amount: 0.3 } }
    : { animate: target };

  return (
    <svg viewBox="-100 -100 200 200" aria-hidden="true" className={className} fill="none">
      <g className={rotate ? "giro-lento" : undefined} style={{ transformOrigin: "0px 0px" }}>
        {shapes.map((s, i) => (
          <motion.path
            key={s.key}
            d={s.d}
            transform={`rotate(${s.angle})`}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            initial={reduce ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            {...animateProps}
            transition={{
              pathLength: { duration, delay: delay + i * 0.12, ease: [0.65, 0, 0.35, 1] },
              opacity: { duration: 0.6, delay: delay + i * 0.12 },
            }}
          />
        ))}
      </g>
    </svg>
  );
}
