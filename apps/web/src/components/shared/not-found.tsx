import Link from 'next/link';
import { buttonStyle } from './button';
import { Message } from './message';
import { Picture } from './picture';
import styles from './pictures.module.css';

const ROUTE = 'M22 70C54 6 84 98 112 48S160 4 164 40S128 92 138 62S190 88 214 42';

export function NotFound({ title, text }: { title: string; text: string }) {
  return (
    <Message title={title} picture={<LostDot />}>
      <p>{text}</p>
      <Link href="/" className={buttonStyle}>
        See all stocks
      </Link>
    </Message>
  );
}

// The live dot wanders off its chart.
export function LostDot() {
  return (
    <Picture>
      <path d={ROUTE} strokeDasharray="0.1 7" className="stroke-muted/60" />
      <circle cx={22} cy={70} r={5} className="fill-card stroke-muted/60" />
      <circle
        r={7}
        className={`fill-gain stroke-card ${styles.wander}`}
        style={{ offsetPath: `path('${ROUTE}')` }}
      />
    </Picture>
  );
}
