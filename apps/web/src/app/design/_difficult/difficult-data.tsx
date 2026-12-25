import Image, { type StaticImageData } from 'next/image';
import { Changes, type Change } from '../changes';
import phoneListAfter from './pictures/phone-list-after.webp';
import phoneListBefore from './pictures/phone-list-before.webp';
import phoneStockAfter from './pictures/phone-stock-after.webp';
import phoneStockBefore from './pictures/phone-stock-before.webp';
import webListAfter from './pictures/web-list-after.webp';
import webListBefore from './pictures/web-list-before.webp';
import webStockAfter from './pictures/web-stock-after.webp';
import webStockBefore from './pictures/web-stock-before.webp';

const APPS = [
  {
    name: 'Website',
    pairs: [
      {
        title: 'Long and tiny prices',
        text: 'The first price ran under the star, and a price of $0.0042 showed as $0.00.',
        before: webListBefore,
        after: webListAfter,
      },
      {
        title: 'A long name on a small screen',
        text: 'The chart’s label touched the edge of the screen, and “Low” fell onto its own line.',
        before: webStockBefore,
        after: webStockAfter,
      },
    ],
  },
  {
    name: 'Phone app, with the largest text',
    pairs: [
      {
        title: 'The list',
        text: 'Names were cut to one letter, and symbols broke in two.',
        before: phoneListBefore,
        after: phoneListAfter,
      },
      {
        title: 'Performance',
        text: '“Past month” and “Past 5 years” broke onto two lines.',
        before: phoneStockBefore,
        after: phoneStockAfter,
      },
    ],
  },
];
const DIFFICULT_CHANGES: Change[] = [
  {
    before: 'On the website, a $1,234,567.89 price ran under the star.',
    now: 'The longest price sets the space for every row.',
    why: 'The small charts also line up now, however long each price is.',
  },
  {
    before: 'A stock worth less than a cent showed as $0.00.',
    now: 'Prices under a dollar have four decimals.',
    why: '$0.00 is wrong, and it looks like the price never loaded.',
  },
  {
    before: 'On the website, a price that never moved had an empty chart.',
    now: 'It has a flat line with prices beside it.',
    why: 'The chart needs a highest and a lowest price, and here they were the same.',
  },
  {
    before: 'With large text, names were cut to one letter.',
    now: 'The small chart shrinks first, and hides if it has to.',
    why: 'The name and the price matter more than a small picture of the day.',
  },
  {
    before: 'With no stocks, the app said “No match” or “No stocks are all today”.',
    now: 'It says there are no stocks to show.',
    why: 'Those messages were written for a search and a filter, and nobody had used either.',
  },
];

export function DifficultData() {
  return (
    <>
      {APPS.map(({ name, pairs }) => (
        <div key={name}>
          <h3 className="pb-4 text-lg font-semibold">{name}</h3>
          <div className="grid items-start gap-x-6 gap-y-8 xl:grid-cols-2">
            {pairs.map(({ title, text, before, after }) => (
              <div key={title}>
                <p className="font-semibold">{title}</p>
                <p className="pb-3 text-muted">{text}</p>
                <div className="grid gap-3 rounded-card border border-line bg-tint p-3 sm:grid-cols-2">
                  <Picture picture={before} label="Before" title={title} />
                  <Picture picture={after} label="Now" title={title} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <Changes items={DIFFICULT_CHANGES} />
    </>
  );
}

interface PictureProps {
  picture: StaticImageData;
  label: string;
  title: string;
}

function Picture({ picture, label, title }: PictureProps) {
  return (
    <figure>
      <Image
        src={picture}
        alt={`${title}, ${label.toLowerCase()}`}
        sizes="(min-width: 640px) 360px, 100vw"
        className="rounded-lg"
      />
      <figcaption className="pt-2 text-center text-sm text-muted">{label}</figcaption>
    </figure>
  );
}
