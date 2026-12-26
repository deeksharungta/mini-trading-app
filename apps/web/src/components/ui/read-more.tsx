import { SHORT_TEXT, splitText } from '@mini-trading/shared/client';
import { useEffect, useRef, useState } from 'react';

// The average width of a letter, as a share of the font size.
const LETTER = 0.45;
const SHOWN_LINES = 1.5;

export function ReadMore({ text }: { text: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [height, setHeight] = useState<number>();
  const [length, setLength] = useState(SHORT_TEXT);
  const textRef = useRef<HTMLParagraphElement>(null);
  const { start, rest } = splitText(text, length);

  // A height can only animate between two numbers, so it is measured.
  useEffect(() => {
    const paragraph = textRef.current!;
    const observer = new ResizeObserver(() => {
      const letter = parseFloat(getComputedStyle(paragraph).fontSize) * LETTER;
      const letters = (SHOWN_LINES * paragraph.offsetWidth) / letter;
      setLength(Math.max(SHORT_TEXT, Math.round(letters)));
      setHeight(paragraph.offsetHeight);
    });
    observer.observe(paragraph);
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ height }} className="-mb-2.5 overflow-hidden transition-[height] duration-400">
      <p ref={textRef} className="pb-2.5 text-muted">
        {start}
        {/* Always in the page, so search engines can read all of it. */}
        <span hidden={!isOpen} className="animate-enter">
          {rest}
        </span>
        {rest && (
          <>
            {isOpen ? ' ' : '… '}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              className="relative font-semibold whitespace-nowrap text-brand after:absolute after:-inset-2.5"
            >
              {isOpen ? 'Read less' : 'Read more'}
            </button>
          </>
        )}
      </p>
    </div>
  );
}
