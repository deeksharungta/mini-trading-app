import { OUT, run, SPRING, type Parts } from './run';

// Goes from the icon's center, outwards.
const outward = (angle: number, radius: number) => `rotate(${angle}deg) translateY(-${radius}px)`;

function sparkle(sparks: Element[], from: number, to: number, time: number, delay = 0) {
  sparks.forEach((spark, index) => {
    const angle = (index * 360) / sparks.length;
    const start = { transform: `${outward(angle, from)} scale(1)`, opacity: 1 };
    const end = { transform: `${outward(angle, to)} scale(0)`, opacity: 1 };
    run(spark, [start, end], time, OUT, delay).effect?.updateTiming({ fill: 'none' });
  });
}

const fade = (gold: Element, on: boolean, delay = 0) =>
  run(gold, { opacity: on ? [0, 1] : [1, 0] }, 150, 'ease-out', delay);

function pop({ turn, gold, sparks }: Parts, on: boolean) {
  if (!on) return;
  const small = { transform: 'scale(0.3) rotate(-70deg)' };
  run(turn, [small, { transform: 'scale(1.35) rotate(10deg)', offset: 0.5 }, {}], 500, 'ease-out');
  fade(gold, on);
  sparkle(sparks, 8, 22, 500);
}

function burst({ turn, gold, ring, sparks }: Parts, on: boolean) {
  if (!on) {
    run(turn, { transform: ['scale(0.8)', 'scale(1)'] }, 200);
    return void fade(gold, on);
  }
  const full = { transform: 'scale(0)', borderWidth: '16px', opacity: 1 };
  run(ring, [full, { transform: 'scale(1.35)', borderWidth: '0px', opacity: 1 }], 450);
  const grow = { transform: ['scale(0)', 'scale(1)'] };
  run(turn, grow, 550, 'cubic-bezier(0.17, 0.89, 0.32, 1.49)', 180);
  sparkle(sparks, 18, 27, 600, 250);
}

function bounce({ turn, gold }: Parts, on: boolean) {
  const peak = on ? 1.3 : 0.85;
  run(turn, { transform: ['none', `scale(${peak})`, 'scale(0.94)', 'none'] }, 420, 'ease-in-out');
  fade(gold, on);
}

function drop({ turn, gold, chip }: Parts, on: boolean) {
  if (!on) {
    run(turn, { transform: ['none', 'translateY(5px)', 'none'] }, 250, 'ease-in-out');
    return void fade(gold, on);
  }
  const above = (scale: number) => `translateY(-32px) scale(${scale})`;
  const steps = [
    { transform: above(0), opacity: 0 },
    { transform: above(1.2), opacity: 1, offset: 0.4 },
    { transform: above(1), opacity: 1, offset: 0.6 },
    { transform: above(1), opacity: 1, offset: 0.7 },
    { transform: 'translateY(0) scale(0.8)', opacity: 1 },
  ];
  if (chip) run(chip, steps, 520, 'ease-in-out');
  const dip = ['none', 'translateY(6px)', 'none', 'translateY(3px)', 'none'];
  run(turn, { transform: dip }, 420, 'ease-in-out', 500);
  fade(gold, on, 510);
}

// The old icon leaves completely before it is allowed back under the new one.
function change(old: Element, next: Element, leave: string, enter: string) {
  const gone = { transform: leave, opacity: 0 };
  run(old, [{ transform: 'none', opacity: 1 }, { ...gone, offset: 0.35 }, gone], 460, 'ease-in');
  run(
    next,
    [
      { transform: enter, opacity: 0 },
      { transform: 'none', opacity: 1 },
    ],
    340,
    SPRING,
    120,
  );
}

function swap({ gold, front }: Parts, on: boolean) {
  const [old, next] = on ? [front, gold] : [gold, front];
  change(old, next, 'scale(0) rotate(90deg)', 'scale(0) rotate(-90deg)');
}

function replace({ gold, front }: Parts, on: boolean) {
  const [old, next] = on ? [front, gold] : [gold, front];
  change(old, next, 'translateY(-12px) scale(0.5)', 'translateY(12px) scale(0.5)');
}

function float({ turn, gold, copies }: Parts, on: boolean) {
  fade(gold, on);
  if (!on) return void run(turn, { transform: ['none', 'scale(0.8)', 'none'] }, 250);
  run(turn, { transform: ['none', 'scale(1.25)', 'none'] }, 350, 'ease-out');
  copies.forEach((copy, index) => {
    const x = (index - 2) * 9;
    const high = `translate(${x}px, ${-30 - (index % 2) * 9}px) scale(0.45) rotate(${x * 2}deg)`;
    const start = { transform: 'scale(0.2)', opacity: 1 };
    const steps = [start, { opacity: 1, offset: 0.6 }, { transform: high, opacity: 0 }];
    run(copy, steps, 800, OUT, index * 40).effect?.updateTiming({ fill: 'none' });
  });
}

function party({ turn, gold, sparks }: Parts, on: boolean) {
  fade(gold, on);
  const tilt = on ? ['rotate(-22deg) scale(1.3)', 'rotate(14deg) scale(1.15)'] : ['rotate(20deg)'];
  run(turn, { transform: ['none', ...tilt, 'none'] }, on ? 600 : 300, 'ease-in-out');
  if (!on) return;
  run(turn, { filter: ['hue-rotate(0deg)', 'hue-rotate(360deg)'] }, 1000, 'linear');
  sparkle(sparks, 10, 26, 700, 80);
}

export const APP_MOVES = { pop, burst, bounce, shop: drop, swap, replace, float, party };
