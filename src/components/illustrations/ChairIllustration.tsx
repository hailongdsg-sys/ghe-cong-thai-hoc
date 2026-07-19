type ChairVariant =
  | "aurora"
  | "zenith"
  | "momentum"
  | "harmony"
  | "junior"
  | "titan";

const VARIANT_CONFIG: Record<
  ChairVariant,
  {
    headrest: boolean;
    headrestHeight: number;
    seatWidth: number;
    lumbarPillow: boolean;
    wingback: boolean;
    baseWidth: number;
  }
> = {
  aurora: {
    headrest: true,
    headrestHeight: 46,
    seatWidth: 92,
    lumbarPillow: false,
    wingback: true,
    baseWidth: 118,
  },
  zenith: {
    headrest: true,
    headrestHeight: 34,
    seatWidth: 86,
    lumbarPillow: false,
    wingback: false,
    baseWidth: 110,
  },
  momentum: {
    headrest: true,
    headrestHeight: 50,
    seatWidth: 96,
    lumbarPillow: true,
    wingback: true,
    baseWidth: 118,
  },
  harmony: {
    headrest: false,
    headrestHeight: 0,
    seatWidth: 82,
    lumbarPillow: false,
    wingback: false,
    baseWidth: 104,
  },
  junior: {
    headrest: false,
    headrestHeight: 0,
    seatWidth: 66,
    lumbarPillow: false,
    wingback: false,
    baseWidth: 86,
  },
  titan: {
    headrest: true,
    headrestHeight: 40,
    seatWidth: 104,
    lumbarPillow: false,
    wingback: true,
    baseWidth: 132,
  },
};

export function ChairIllustration({
  variant,
  className,
}: {
  variant: ChairVariant;
  className?: string;
}) {
  const cfg = VARIANT_CONFIG[variant];
  const cx = 150;
  const seatY = 168;
  const backTop = seatY - 96 - cfg.headrestHeight * 0.6;

  return (
    <svg
      viewBox="0 0 300 300"
      className={className}
      role="img"
      aria-hidden="true"
    >
      <circle cx={150} cy={150} r={140} className="fill-surface-alt" />

      {/* floor shadow */}
      <ellipse
        cx={cx}
        cy={244}
        rx={cfg.baseWidth / 2 + 14}
        ry={8}
        className="fill-primary/10"
      />

      {/* base + casters */}
      <g className="stroke-primary" strokeWidth={5} strokeLinecap="round">
        <line x1={cx} y1={210} x2={cx} y2={236} />
        {[-1, -0.5, 0, 0.5, 1].map((m) => (
          <line
            key={m}
            x1={cx}
            y1={230}
            x2={cx + m * (cfg.baseWidth / 2)}
            y2={238}
          />
        ))}
      </g>
      {[-1, -0.5, 0, 0.5, 1].map((m) => (
        <circle
          key={m}
          cx={cx + m * (cfg.baseWidth / 2)}
          cy={239}
          r={4.5}
          className="fill-primary"
        />
      ))}

      {/* gas lift column */}
      <rect
        x={cx - 6}
        y={188}
        width={12}
        height={24}
        rx={3}
        className="fill-primary"
      />

      {/* armrests */}
      <g className="fill-none stroke-primary" strokeWidth={5} strokeLinecap="round">
        <path
          d={`M ${cx - cfg.seatWidth / 2 - 6} ${seatY - 6} v -34 q 0 -8 8 -8 h 14`}
        />
        <path
          d={`M ${cx + cfg.seatWidth / 2 + 6} ${seatY - 6} v -34 q 0 -8 -8 -8 h -14`}
        />
      </g>

      {/* seat cushion */}
      <rect
        x={cx - cfg.seatWidth / 2}
        y={seatY - 14}
        width={cfg.seatWidth}
        height={26}
        rx={10}
        className="fill-surface-raised stroke-primary"
        strokeWidth={5}
      />

      {/* backrest */}
      <path
        d={`M ${cx - cfg.seatWidth / 2 + (cfg.wingback ? 4 : 0)} ${seatY - 4}
            C ${cx - cfg.seatWidth / 2 - 10} ${seatY - 60},
              ${cx - cfg.seatWidth / 2 + 6} ${backTop + 24},
              ${cx - 20} ${backTop}
            L ${cx + 20} ${backTop}
            C ${cx + cfg.seatWidth / 2 - 6} ${backTop + 24},
              ${cx + cfg.seatWidth / 2 + 10} ${seatY - 60},
              ${cx + cfg.seatWidth / 2 - (cfg.wingback ? 4 : 0)} ${seatY - 4}
            Z`}
        className="fill-surface-raised stroke-primary"
        strokeWidth={5}
        strokeLinejoin="round"
      />

      {/* lumbar support line */}
      <path
        d={`M ${cx - cfg.seatWidth / 2 + 16} ${seatY - 40} Q ${cx} ${seatY - 52} ${cx + cfg.seatWidth / 2 - 16} ${seatY - 40}`}
        className="fill-none stroke-accent"
        strokeWidth={4}
        strokeLinecap="round"
      />

      {cfg.lumbarPillow && (
        <rect
          x={cx - 22}
          y={seatY - 66}
          width={44}
          height={26}
          rx={10}
          className="fill-accent/20 stroke-accent"
          strokeWidth={4}
        />
      )}

      {cfg.headrest && (
        <rect
          x={cx - 26}
          y={backTop - cfg.headrestHeight + 10}
          width={52}
          height={cfg.headrestHeight}
          rx={14}
          className="fill-surface-raised stroke-primary"
          strokeWidth={5}
        />
      )}
    </svg>
  );
}
