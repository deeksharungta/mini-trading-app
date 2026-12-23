export function Skeleton({ className }: { className: string }) {
  return <span className={`block animate-pulse bg-line ${className}`} />;
}
