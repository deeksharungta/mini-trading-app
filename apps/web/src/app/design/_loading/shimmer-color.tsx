export function ShimmerColor() {
  return (
    <linearGradient id="shimmer" data-part="shine" gradientUnits="userSpaceOnUse" x1="-160" x2="0">
      <stop offset="0" stopColor="var(--line)" />
      <stop offset="0.5" stopColor="var(--muted)" />
      <stop offset="1" stopColor="var(--line)" />
    </linearGradient>
  );
}
