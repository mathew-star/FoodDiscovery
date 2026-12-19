'use client';

import { Check } from 'lucide-react';
import { useState } from 'react';
import { sentimentLabelKey, sentiments, type Sentiment } from '@/features/ratings/schemas/sentiment';
import { t } from '@/i18n';
import { places } from '../lib/content';
import { DietGlyph } from './home-marks';

/* Illustrative split for the example dish; the panel says so. */
const shares: Record<Sentiment, number> = { loved: 74, good: 18, okay: 5, skip: 3 };
const branch = places.noorOldCity;

/**
 * Four verdicts as controls. Picking one keeps the distribution fixed and lights its row in the
 * example panel; nothing rotates on its own.
 */
export function VerdictPicker() {
  const [verdict, setVerdict] = useState<Sentiment>('loved');

  return (
    <div className="lp-picker">
      <div className="lp-verdict-list" role="group" aria-label={t('home.verdict.pick')}>
        {sentiments.map((word) => (
          <button
            key={word}
            type="button"
            className="lp-verdict"
            data-verdict={word}
            aria-pressed={verdict === word}
            onClick={() => setVerdict(word)}
          >
            <span className="lp-verdict__word">{t(sentimentLabelKey[word])}</span>
            <span className="lp-verdict__def">{t(`home.verdict.defs.${word}`)}</span>
            <span className="lp-verdict__check" aria-hidden="true">
              <Check />
            </span>
          </button>
        ))}
      </div>

      <p className="lp-verdict-meaning" aria-live="polite">
        <strong>{t(sentimentLabelKey[verdict])}</strong> {t(`home.verdict.defs.${verdict}`)}
      </p>

      <article className="lp-rating" data-verdict={verdict} aria-labelledby="rating-dish">
        <header className="lp-rating__head">
          <p className="lp-rating__sample">{t('home.verdict.example')}</p>
          <h3 id="rating-dish" className="lp-rating__dish">
            <DietGlyph diet="nonveg" />
            {t('home.verdict.dish')}
          </h3>
          <p className="lp-rating__branch">
            {branch.name}, {branch.area}
          </p>
        </header>
        <ul className="lp-rating__rows">
          {sentiments.map((word) => (
            <li key={word} className="lp-rating__row" data-verdict={word} data-on={verdict === word}>
              <span className="lp-rating__label">{t(sentimentLabelKey[word])}</span>
              <span className="lp-rating__bar" aria-hidden="true">
                <span style={{ ['--share' as string]: shares[word] / 100 }} />
              </span>
              <span className="lp-rating__pct num">{shares[word]}%</span>
            </li>
          ))}
        </ul>
        <p className="lp-rating__note">{t('home.verdict.scope')}</p>
      </article>
    </div>
  );
}
