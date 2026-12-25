export interface Tool {
  name: string;
  url: string;
  text: string;
}

export function LinkList({ title, tools }: { title: string; tools: Tool[] }) {
  return (
    <div>
      <h3 className="pb-3 text-lg font-semibold">{title}</h3>
      <ul className="overflow-hidden rounded-card border border-line bg-card">
        {tools.map(({ name, url, text }) => (
          <li
            key={name}
            className="grid items-baseline gap-x-6 gap-y-1 border-b border-line p-4 last:border-b-0 sm:grid-cols-3 md:px-5"
          >
            <p className="font-semibold">
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-line underline-offset-4 hover:decoration-brand"
              >
                {name}
              </a>
            </p>
            <p className="text-muted sm:col-span-2">{text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
