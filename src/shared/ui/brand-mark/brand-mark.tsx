interface BrandMarkProps {
  inverse?: boolean;
  compact?: boolean;
}

export function BrandMark({ inverse = false, compact = false }: BrandMarkProps) {
  return (
    <span
      className={`brand-mark${inverse ? " brand-mark--inverse" : ""}${compact ? " brand-mark--compact" : ""}`}
      aria-label="СнимиСинема"
    >
      <span aria-hidden="true">СНИМИ</span>
      <span className="brand-mark__play" aria-hidden="true">
        <span />
      </span>
      <span aria-hidden="true">СИНЕМА</span>
    </span>
  );
}
