import { BarDemos } from './bars/bar-demos';
import { Colors } from './brand/colors';
import { Fonts } from './brand/fonts';
import { DifficultData } from './difficult/difficult-data';
import { EmptyDemos, OfflineDemo } from './empty/empty-demo';
import { LoadingDemos } from './loading/loading-demos';
import { BREAK_UI_URL } from './tools/skills';
import { ChartLabels } from './tried/chart-labels';
import { WatchDemos } from './watchlist/watch-demos';
import { Changes } from './changes';
import { ChartDemo } from './chart-demo';
import { ChartErrorDemo } from './chart-error-demo';
import { CHART_CHANGES, DETAIL_CHANGES } from './history';
import { ListDemo } from './list-demo';
import { MADE_WITH } from './made-with';
import { PeriodDemos } from './periods/period-demos';
import { PriceDemo } from './price-demo';
import { TheApp } from './the-app';

const LOOK = [
  {
    id: 'app',
    title: 'The app',
    text: 'One list, one page for each stock, and a watchlist, on the web and on the phone.',
    demo: <TheApp />,
  },
  {
    id: 'colours',
    title: 'Colours',
    text: 'It should look like it belongs to Sarwa, so the dark green and the gold are theirs. Profit and loss use a brighter green and red.',
    demo: <Colors />,
  },
  {
    id: 'fonts',
    title: 'Fonts',
    text: 'Sarwa’s own fonts need a licence, so these are free ones that look close to them.',
    demo: <Fonts />,
  },
];

const ELEMENTS = [
  {
    id: 'price',
    title: 'Price',
    text: 'The number people look at most. It has to show that it moved and still be easy to read.',
    demo: <PriceDemo />,
  },
  {
    id: 'chart',
    title: 'Chart',
    text: 'This is the real one from the stock page, running now. Change the period to see it zoom, or press the button next to the periods to turn the line into candles.',
    demo: (
      <>
        <ChartDemo />
        <ChartLabels />
        <Changes items={CHART_CHANGES} />
      </>
    ),
  },
  {
    id: 'periods',
    title: 'Period tabs',
    text: 'Ten looks, most of them from real trading apps. Press a period in any of them to try it on the chart, then change how it moves and where it sits.',
    demo: <PeriodDemos />,
  },
  {
    id: 'stock-details',
    title: 'Stock details',
    text: 'What the company does and how it is doing, below the chart. It should help without getting in the way of the price.',
    demo: <Changes items={DETAIL_CHANGES} />,
  },
  {
    id: 'list',
    title: 'List',
    text: 'Switch between the tabs to compare three ways for the rows to arrive.',
    demo: <ListDemo />,
  },
  {
    id: 'watchlist',
    title: 'Watchlist',
    text: 'Fourteen ways to add a stock and take it off again. Pick an icon, then press any of them.',
    demo: <WatchDemos />,
  },
  {
    id: 'bottom-bar',
    title: 'Bottom bar',
    text: 'How people move around the phone app. Press a tab and every bar follows, then try the other icons.',
    demo: <BarDemos />,
  },
  {
    id: 'loading',
    title: 'Loading',
    text: 'Pick one for the list and one for the chart, and see them together on both screens.',
    demo: <LoadingDemos />,
  },
  {
    id: 'empty',
    title: 'Empty screens',
    text: 'Pick a picture to see it on its screen. Press it again to replay it.',
    demo: <EmptyDemos />,
  },
  {
    id: 'errors',
    title: 'Errors',
    text: 'When the chart fails, its line shrinks into a squiggle, and grows back when it loads. The idea comes from the Family app.',
    demo: (
      <>
        <ChartErrorDemo />
        <OfflineDemo />
      </>
    ),
  },
  {
    id: 'difficult-data',
    title: 'Difficult data',
    text: (
      <>
        I used the{' '}
        <a
          href={BREAK_UI_URL}
          target="_blank"
          rel="noreferrer"
          className="text-brand underline decoration-line underline-offset-4 hover:decoration-brand"
        >
          break-ui
        </a>{' '}
        skill, by Emil Kowalski, to fill both apps with the worst data they could get. This is what
        broke, and how I then fixed it.
      </>
    ),
    demo: <DifficultData />,
  },
];

export const GROUPS = [
  { name: 'The look', sections: LOOK },
  { name: 'Elements', sections: ELEMENTS },
  { name: 'Made with', sections: MADE_WITH },
];
