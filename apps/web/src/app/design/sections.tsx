import { BarDemos } from './_bars/bar-demos';
import { Colors } from './_brand/colors';
import { Fonts } from './_brand/fonts';
import { EmptyDemos, OfflineDemo } from './_empty/empty-demo';
import { LoadingDemos } from './_loading/loading-demos';
import { ChartLabels } from './_tried/chart-labels';
import { WatchDemos } from './_watchlist/watch-demos';
import { Changes } from './changes';
import { ChartDemo } from './chart-demo';
import { ChartErrorDemo } from './chart-error-demo';
import { CHART_CHANGES } from './history';
import { ListDemo } from './list-demo';
import { PeriodDemos } from './_periods/period-demos';
import { PriceDemo } from './price-demo';
import { TheApp } from './the-app';
import { LinkList } from './_tools/link-list';
import { INSPIRATION } from './_tools/inspiration';
import { APP_PACKAGES, DESIGN_PACKAGES, NOT_CHOSEN } from './_tools/packages';
import { ANIMATION_SKILLS, OTHER_SKILLS } from './_tools/skills';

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
    text: 'It should look like it belongs to Sarwa, so the greens and the gold are theirs.',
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
    text: 'This is the real one from the stock page, running now. Change the period to see it zoom.',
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
];

const MADE_WITH = [
  {
    id: 'packages',
    title: 'Packages',
    text: 'Everything the two apps are made with, and what was left out.',
    demo: (
      <>
        <LinkList title="Design" tools={DESIGN_PACKAGES} />
        <LinkList title="The rest of the app" tools={APP_PACKAGES} />
        <LinkList title="Looked at, not used" tools={NOT_CHOSEN} />
      </>
    ),
  },
  {
    id: 'inspiration',
    title: 'Inspiration',
    text: 'Where the ideas came from.',
    demo: <LinkList title="Screens" tools={INSPIRATION} />,
  },
  {
    id: 'skills',
    title: 'Skills',
    text: 'Skills are written advice that an AI follows. The animation ones were right on paper, but some of the advice felt wrong in the app and was undone.',
    demo: (
      <>
        <LinkList title="Animation skills" tools={ANIMATION_SKILLS} />
        <LinkList title="Where they come from, and others" tools={OTHER_SKILLS} />
      </>
    ),
  },
];

export const GROUPS = [
  { name: 'The look', sections: LOOK },
  { name: 'Elements', sections: ELEMENTS },
  { name: 'Made with', sections: MADE_WITH },
];
