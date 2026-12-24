export interface Source {
  app: string;
  url: string;
}

export function SourceLink({ source }: { source: Source }) {
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noreferrer"
      className="pt-2 text-sm text-brand underline decoration-line underline-offset-4 hover:decoration-brand"
    >
      Inspired by {source.app}
    </a>
  );
}
