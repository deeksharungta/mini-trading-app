'use client';

import type { NewsItem } from '@mini-trading/shared';
import { newsAge, scrollEdges } from '@mini-trading/shared/client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { StockLogo } from '@/components/shared/stock-logo';
import { Icon } from '@/components/ui/icon';
import { isMotionReduced } from '@/lib/browser';

interface StockNewsProps {
  symbol: string;
  news: NewsItem[];
}

export function StockNews({ symbol, news }: StockNewsProps) {
  const list = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ left: false, right: false });
  const updateEdges = () => {
    const { scrollLeft, clientWidth, scrollWidth } = list.current!;
    const { left, right } = scrollEdges(scrollLeft, clientWidth, scrollWidth);
    setEdges((last) => (last.left === left && last.right === right ? last : { left, right }));
  };
  // Also runs once at the start.
  useEffect(() => {
    const observer = new ResizeObserver(updateEdges);
    observer.observe(list.current!);
    return () => observer.disconnect();
  }, []);
  const scroll = (direction: 1 | -1) =>
    list.current?.scrollBy({
      left: direction * list.current.clientWidth,
      behavior: isMotionReduced() ? 'instant' : 'smooth',
    });
  return (
    <div className="relative">
      <div className="absolute right-0 bottom-full mb-2 hidden gap-1 split:flex">
        <ScrollButton label="Previous news" icon="previous" onClick={() => scroll(-1)} />
        <ScrollButton label="More news" icon="next" onClick={() => scroll(1)} />
      </div>
      <ul
        ref={list}
        onScroll={updateEdges}
        // A card stops clear of the blur, so its text can be read.
        className="flex snap-x snap-mandatory scroll-pl-10 gap-4 overflow-x-auto overscroll-x-contain pb-1 [scrollbar-width:none]"
      >
        {news.map((item) => (
          <li key={item.id} className="w-64 shrink-0 snap-start">
            <NewsCard symbol={symbol} item={item} />
          </li>
        ))}
      </ul>
      <EdgeBlur isShown={edges.left} className="left-0 bg-linear-to-r mask-r-from-0%" />
      <EdgeBlur isShown={edges.right} className="right-0 bg-linear-to-l mask-l-from-0%" />
    </div>
  );
}

function EdgeBlur({ isShown, className }: { isShown: boolean; className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 w-10 from-card to-transparent backdrop-blur-sm transition-opacity duration-200 ${isShown ? '' : 'opacity-0'} ${className}`}
    />
  );
}

interface ScrollButtonProps {
  label: string;
  icon: 'previous' | 'next';
  onClick: () => void;
}

function ScrollButton({ label, icon, onClick }: ScrollButtonProps) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="grid size-8 place-items-center rounded-full text-muted transition hover:bg-tint hover:text-brand active:scale-95"
    >
      <Icon name={icon} className="size-4.5" />
    </button>
  );
}

function NewsCard({ symbol, item }: { symbol: string; item: NewsItem }) {
  const [hasFailed, setHasFailed] = useState(false);

  return (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className="group block rounded-lg">
      <span className="relative grid aspect-video place-items-center overflow-hidden rounded-lg bg-tint">
        {/* The logo shows until the picture has loaded. */}
        <StockLogo symbol={symbol} className="size-14" />
        {item.image && !hasFailed && (
          <Image
            src={item.image}
            alt=""
            fill
            // Our server has already made it small.
            unoptimized
            loading="eager"
            fetchPriority="low"
            onError={() => setHasFailed(true)}
            className="object-cover"
          />
        )}
      </span>
      <span className="mt-3 line-clamp-3 font-medium wrap-anywhere group-hover:underline">
        {item.headline}
      </span>
      {/* The server's clock and time zone can give a slightly different age. */}
      <span suppressHydrationWarning className="mt-1 block truncate text-label text-muted">
        {item.source} · {newsAge(item.time)}
      </span>
    </a>
  );
}
