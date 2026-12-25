import type { Tool } from './link-list';

export const ANIMATION_SKILLS: Tool[] = [
  {
    name: 'remove-animations',
    url: 'https://aiforui.dev/skills/remove-animations',
    text: 'A stock now opens at once, and that stayed. It also stopped the list’s rows easing in, which made the list feel flat, so they are back.',
  },
  {
    name: 'improve-animations',
    url: 'https://aiforui.dev/skills/improve-animations',
    text: 'Buttons react the moment they are pressed, and that stayed. Its sharper curve made the list feel rushed, so the rows went back to the gentle one.',
  },
  {
    name: 'find-animation-opportunities',
    url: 'https://aiforui.dev/skills/find-animation-opportunities',
    text: 'Rows light up while they are pressed.',
  },
  {
    name: 'mobile-native',
    url: 'https://aiforui.dev/skills/mobile-native',
    text: 'On a phone, the browser’s bar matches the header, and a long press doesn’t select a button’s text.',
  },
  {
    name: 'fix-layout-shift',
    url: 'https://aiforui.dev/skills/fix-layout-shift',
    text: 'A last check that nothing jumps while a page loads.',
  },
  {
    name: 'animate-expo',
    url: 'https://aiforui.dev/skills/animate-expo',
    text: 'Advice for the phone app. Read, but not used yet.',
  },
];

export const OTHER_SKILLS: Tool[] = [
  {
    name: 'break-ui',
    url: 'https://www.ui-skills.com/skills/emilkowalski/break-ui',
    text: 'Fills the app with difficult data to see what breaks. Long prices and names, prices under a cent, flat charts and very large text now fit.',
  },
  {
    name: 'Emil Kowalski’s skills',
    url: 'https://github.com/emilkowalski/skills',
    text: 'Where the animation skills come from. They helped decide what to animate and what to leave still.',
  },
  {
    name: 'AI for UI',
    url: 'https://aiforui.dev/existing-app',
    text: 'The order to use them in when an app already exists: remove, improve, find, then check.',
  },
  {
    name: 'tstack',
    url: 'https://github.com/t3dotgg/tstack',
    text: 'The starting point for this project’s pull request skill.',
  },
  {
    name: 'frontend-design',
    url: 'https://github.com/anthropics/claude-plugins-official',
    text: 'Used while drawing the first design. It warns against looks that every generated page has.',
  },
];
