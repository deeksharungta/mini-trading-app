const LINE = 'M0 28C8 28 10 20 18 21S30 32 38 30 48 14 56 15 68 26 76 23 88 8 100 10';

export function PulsingChart() {
  return (
    <svg
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      className="size-full animate-pulse px-3 py-6"
    >
      <path d={`${LINE}V40H0Z`} className="fill-tint" />
      <path
        d={LINE}
        fill="none"
        strokeWidth={2}
        vectorEffect="non-scaling-stroke"
        className="stroke-line"
      />
    </svg>
  );
}
