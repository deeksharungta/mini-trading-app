'use client';

import { useEffect, useRef, useState } from 'react';
import { SlowMotion } from './slow-motion';

interface SidebarProps {
  groups: { name: string; sections: { id: string; title: string }[] }[];
}

// Next to the page on a wide screen, and a bar at the top on a phone.
export function Sidebar({ groups }: SidebarProps) {
  const list = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(groups[0]?.sections[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const section = entries.find(({ isIntersecting }) => isIntersecting)?.target;
        if (!section) return;
        setCurrent(section.id);
        const link = list.current?.querySelector<HTMLElement>(`[href="#${section.id}"]`);
        if (link) list.current?.scrollTo({ left: link.offsetLeft - link.offsetWidth });
      },
      { rootMargin: '-25% 0px -74% 0px' },
    );
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="sticky top-0 z-20 flex items-center gap-2 border-b border-line bg-card px-3 lg:h-dvh lg:w-60 lg:shrink-0 lg:flex-col lg:items-stretch lg:border-r lg:border-b-0 lg:py-5"
    >
      <div
        ref={list}
        className="relative flex min-w-0 flex-1 overflow-auto max-lg:[scrollbar-width:none] lg:block"
      >
        {groups.map(({ name, sections }) => (
          <div key={name} className="shrink-0 lg:pb-5">
            <p className="px-3 pb-1 text-sm text-muted max-lg:sr-only">{name}</p>
            <ul className="flex lg:block">
              {sections.map(({ id, title }) => (
                <li key={id} className="shrink-0">
                  <a
                    href={`#${id}`}
                    aria-current={id === current ? 'true' : undefined}
                    className="flex h-12 items-center px-3 text-sm font-semibold text-muted -outline-offset-2 transition-colors hover:text-brand aria-current:text-brand lg:h-9 lg:rounded-lg lg:aria-current:bg-tint"
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="lg:border-t lg:border-line lg:px-3 lg:pt-3">
        <SlowMotion />
      </div>
    </nav>
  );
}
