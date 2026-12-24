import { APP_MOVES } from './app-moves';
import { OUT, run, SPRING } from './run';

export type Move =
  keyof typeof APP_MOVES | 'fill' | 'trace' | 'flip' | 'drop' | 'pieces' | 'spring';

const FALL = 'cubic-bezier(0.5, 0, 0.9, 0.4)';
const FULL = 'inset(-10%)';
const EMPTY = 'inset(100% -10% -10% -10%)';

// Where each of the five points flies in from, in pixels.
const awayFrom = (index: number) => {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / 5;
  return `translate(${17 * Math.cos(angle)}px, ${17 * Math.sin(angle)}px)`;
};

export function play(move: Move, root: Element, on: boolean) {
  const turn = root.querySelector('[data-part=turn]');
  const ring = root.querySelector('[data-part=ring]');
  const gold = [...root.querySelectorAll('[data-part=gold]')];
  const first = gold[0];
  if (!turn || !ring || !first) return;
  root.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());

  if (move in APP_MOVES) {
    const all = (name: string) => [...root.querySelectorAll(`[data-part=${name}]`)];
    const rest = { front: all('front')[0]!, chip: all('chip')[0] ?? null };
    const extras = { sparks: all('spark'), copies: all('copy') };
    APP_MOVES[move as keyof typeof APP_MOVES]({ turn, ring, gold: first, ...rest, ...extras }, on);
    return;
  }

  if (move === 'fill') {
    run(first, { clipPath: on ? [EMPTY, FULL] : [FULL, EMPTY] }, on ? 520 : 380, 'ease-in-out');
    const tilt = ['rotate(0deg)', 'rotate(-9deg)', 'rotate(7deg)', 'rotate(0deg)'];
    run(turn, { transform: tilt }, on ? 560 : 400, 'ease-in-out');
  }

  const line = first.querySelector('path');
  if (move === 'trace' && line) {
    const visible = { strokeOpacity: [1, 1] };
    const draw = { ...visible, strokeDashoffset: on ? [1, 0] : [0, -1] };
    run(line, draw, on ? 420 : 380, 'ease-in-out', on ? 0 : 80);
    run(line, { fillOpacity: on ? [0, 1] : [1, 0] }, on ? 200 : 140, 'ease-out', on ? 380 : 0);
  }

  if (move === 'spring') {
    const pressed = { transform: 'scale(0.6) rotate(-36deg)', offset: 0.25 };
    const sprung = { transform: 'scale(1.35) rotate(15deg)', offset: 0.6 };
    const smaller = { transform: 'scale(0.75) rotate(-15deg)', offset: 0.4 };
    run(turn, on ? [{}, pressed, sprung, {}] : [{}, smaller, {}], on ? 500 : 300, 'ease-in-out');
    run(first, { opacity: on ? [0, 1] : [1, 0] }, 150, 'ease-out');
  }

  if (move === 'flip') {
    const frames = on
      ? ['rotateY(0deg) scale(1)', 'rotateY(110deg) scale(1.3)', 'rotateY(180deg) scale(1)']
      : ['rotateY(180deg) scale(1)', 'rotateY(70deg) scale(0.8)', 'rotateY(0deg) scale(1)'];
    run(turn, { transform: frames }, on ? 520 : 380, 'ease-in-out');
  }

  if (move === 'drop' && on) {
    const above = 'translateY(-34px) scale(1.7) rotate(-30deg)';
    run(first, [{ transform: above, opacity: 0 }, { opacity: 1, offset: 0.4 }, {}], 260, FALL);
    run(turn, [{}, { transform: 'scale(1.25, 0.7)', offset: 0.45 }, {}], 580, SPRING);
    const ripple = [
      { transform: 'scale(0.6)', opacity: 0.9 },
      { transform: 'scale(1.7)', opacity: 0 },
    ];
    run(ring, ripple, 420, OUT, 250).effect?.updateTiming({ fill: 'none' });
  }

  if (move === 'drop' && !on) {
    const tipped = { transform: 'translateY(2px) rotate(40deg)', opacity: 1, offset: 0.4 };
    const fallen = { transform: 'translateY(38px) rotate(95deg)', opacity: 0 };
    run(first, [{ transform: 'none', opacity: 1 }, tipped, fallen], 520, 'ease-in');
  }

  if (move === 'pieces') {
    gold.forEach((piece, index) => {
      const away = { transform: `${awayFrom(index)} rotate(90deg) scale(0.5)`, opacity: 0 };
      const joined = { transform: 'none', opacity: 1 };
      run(
        piece,
        on ? [away, joined] : [joined, away],
        450,
        on ? OUT : 'ease-in-out',
        on ? index * 45 : 0,
      );
    });
    if (on) run(turn, { transform: ['scale(1)', 'scale(1.22)', 'scale(1)'] }, 240, 'ease-out', 460);
  }
}
