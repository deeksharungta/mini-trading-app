import phoneListAfter from './pictures/phone-list-after.webp';
import phoneListBefore from './pictures/phone-list-before.webp';
import phoneStockAfter from './pictures/phone-stock-after.webp';
import phoneStockBefore from './pictures/phone-stock-before.webp';
import webListAfter from './pictures/web-list-after.webp';
import webListBefore from './pictures/web-list-before.webp';
import webStockAfter from './pictures/web-stock-after.webp';
import webStockBefore from './pictures/web-stock-before.webp';

export const APPS = [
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
