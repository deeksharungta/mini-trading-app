export function ChartSkeleton() {
  return (
    <svg
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      role="status"
      aria-label="Loading chart"
      className="size-full animate-pulse px-3 py-6"
    >
      <path
        d="M0 28C8 28 10 20 18 21S30 32 38 30 48 14 56 15 68 26 76 23 88 8 100 10V40H0Z"
        className="fill-tint"
      />
      <path
        d="M0 28C8 28 10 20 18 21S30 32 38 30 48 14 56 15 68 26 76 23 88 8 100 10"
        fill="none"
        strokeWidth={2}
        vectorEffect="non-scaling-stroke"
        className="stroke-line"
      />
    </svg>
  );
}
