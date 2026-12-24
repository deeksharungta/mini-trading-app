export function Footer() {
  return (
    <footer className="flex shrink-0 flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line bg-card px-4 py-3 text-xs text-muted lg:pr-8 lg:pl-5">
      <p>Take-home demo, not a Sarwa product</p>
      {/* Elbstream asks for a visible link of at least 12 points, which is 16px on a website. */}
      <a href="https://elbstream.com/logos" className="text-base hover:underline">
        Logos by Elbstream
      </a>
    </footer>
  );
}
