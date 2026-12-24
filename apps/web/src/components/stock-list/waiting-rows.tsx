import { Picture, wait } from '@/components/shared/picture';
import styles from '@/components/shared/pictures.module.css';

// The rows that are missing, in grey.
export function WaitingRows() {
  return (
    <Picture>
      {[14, 48, 82].map((y, index) => (
        <g key={y} opacity={1 - index * 0.32}>
          <g className={styles.fadeIn} style={wait(index * 150)}>
            <circle cx={62} cy={y} r={11} className="fill-line" />
            <path d={`M86 ${y - 5}h44M86 ${y + 6}h24`} strokeWidth={6} className="stroke-line" />
            <path d={`M164 ${y}h22`} strokeWidth={6} className="stroke-line" />
          </g>
        </g>
      ))}
    </Picture>
  );
}
