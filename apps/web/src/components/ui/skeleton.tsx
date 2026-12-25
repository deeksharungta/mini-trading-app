export function Skeleton({ className }: { className: string }) {
  return (
    <span className={`relative block overflow-hidden bg-line ${className}`}>
      <Shimmer />
    </span>
  );
}

export function Shimmer() {
  return (
    <span className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-card/70 to-transparent" />
  );
}
