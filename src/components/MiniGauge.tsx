import { logScalePercent } from "@/lib/format";

export function MiniGauge({
  upTo,
  ended = false,
}: {
  upTo: number | null;
  ended?: boolean;
}) {
  if (ended || upTo === null || upTo <= 0) {
    return (
      <div className="g-wrap" aria-hidden="true">
        <div className="g d">
          <span className="g-dot" style={{ left: "50%" }} />
        </div>
      </div>
    );
  }

  const pct = Math.max(3, Math.min(97, logScalePercent(upTo)));
  return (
    <div className="g-wrap" aria-hidden="true">
      <div className="g">
        <span className="g-needle" style={{ left: `${pct}%` }} />
      </div>
    </div>
  );
}
