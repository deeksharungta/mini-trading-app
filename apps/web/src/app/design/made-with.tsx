import { LinkList } from './_tools/link-list';
import { INSPIRATION } from './_tools/inspiration';
import { APP_PACKAGES, DESIGN_PACKAGES, NOT_CHOSEN } from './_tools/packages';
import { ANIMATION_SKILLS, OTHER_SKILLS } from './_tools/skills';

export const MADE_WITH = [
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
