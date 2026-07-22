import { Plane } from "lucide-react";

export function FlightPath({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox="0 0 400 160" className="h-full w-full" fill="none" preserveAspectRatio="none">
        <path
          d="M10 130 C 90 100, 110 160, 190 110 S 300 30, 380 40"
          stroke="var(--brand-navy)"
          strokeOpacity="0.3"
          strokeWidth="2"
          strokeDasharray="5 9"
          strokeLinecap="round"
        />
      </svg>
      <Plane
        className="absolute size-5 -translate-x-1/2 -translate-y-1/2 rotate-45 text-primary/60"
        style={{ left: "95%", top: "25%" }}
        strokeWidth={2}
      />
    </div>
  );
}
