import type { NewsItem } from '@mini-trading/shared';
import { newsAge } from '@mini-trading/shared/client';
import Image from 'next/image';

export function StockNews({ news }: { news: NewsItem[] }) {
  return (
    <ul className="divide-y divide-line">
      {news.map(({ id, headline, source, url, image, time }) => (
        <li key={id}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 py-3.5"
          >
            <span className="min-w-0 flex-1">
              <span className="line-clamp-2 font-medium wrap-anywhere group-hover:underline">
                {headline}
              </span>
              <span className="mt-1 block text-label text-muted">
                {source} · {newsAge(time)}
              </span>
            </span>
            {image && (
              <Image
                src={image}
                alt=""
                width={56}
                height={56}
                // The pictures come from many websites, so Next.js can't be told which to allow.
                unoptimized
                className="size-14 shrink-0 rounded-lg bg-line object-cover"
              />
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
