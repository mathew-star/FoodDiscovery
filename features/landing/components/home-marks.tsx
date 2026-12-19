import { dietLabelKey, type Diet } from '@/features/dishes/schemas/diet';
import { sentimentLabelKey, type Sentiment } from '@/features/ratings/schemas/sentiment';
import { t } from '@/i18n';

/** The Indian food mark by shape, not colour: a dot for veg, a triangle for non-veg, a half dot for egg. */
export function DietGlyph({ diet }: { diet: Diet }) {
  return (
    <svg className="diet" viewBox="0 0 14 14" role="img" aria-label={t(dietLabelKey[diet])}>
      <rect
        x="0.75"
        y="0.75"
        width="12.5"
        height="12.5"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {diet === 'veg' && <circle cx="7" cy="7" r="3" fill="currentColor" />}
      {diet === 'nonveg' && <path d="M7 3.5 10.5 10h-7z" fill="currentColor" />}
      {diet === 'egg' && <path d="M4 7a3 3 0 0 1 6 0z" fill="currentColor" />}
    </svg>
  );
}

/** A verdict is always a word; teal only for Loved. */
export function VerdictTag({ verdict }: { verdict: Sentiment }) {
  return <span className={`tag tag--${verdict}`}>{t(sentimentLabelKey[verdict])}</span>;
}
