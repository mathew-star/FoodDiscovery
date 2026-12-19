'use client';

import { Check, MapPin } from 'lucide-react';
import { useState } from 'react';
import { t } from '@/i18n';
import { formatRupees } from '@/shared/lib/money';
import { battleShares, heroBattle } from '../lib/content';
import { DietGlyph } from './home-marks';

type SideId = (typeof heroBattle.sides)[number]['id'];

/** The split stays hidden until a pick, the same rule real battles follow. */
export function DishBattle() {
  const [pick, setPick] = useState<SideId | null>(null);
  const question = t('home.battle.question');

  return (
    <div className="lp-battle__play" data-picked={pick !== null}>
      <p className="lp-battle__q">
        <DietGlyph diet="nonveg" />
        {question}
      </p>
      <div className="lp-battle__sides" role="group" aria-label={question}>
        {heroBattle.sides.map((side) => {
          const picked = pick === side.id;
          return (
            <button
              key={side.id}
              type="button"
              className="lp-side"
              aria-pressed={picked}
              onClick={() => setPick(side.id)}
              style={{ ['--share' as string]: pick ? battleShares[side.id] / 100 : 0 }}
            >
              <span className="lp-side__place">{side.place.name}</span>
              <span className="lp-side__area small">
                <MapPin aria-hidden="true" />
                {side.place.area}, {side.distanceKm} {t('home.battle.away')}
              </span>
              <span className="lp-side__price">
                <span className="num">{formatRupees(side.pricePaise)}</span>
                <span className="small">{t('home.battle.plate')}</span>
              </span>
              <span className="lp-side__result" aria-live="polite">
                {pick ? (
                  <>
                    <span className="lp-side__share num">{battleShares[side.id]}%</span>
                    {picked && (
                      <span className="lp-side__mine">
                        <Check aria-hidden="true" />
                        {t('home.battle.yourPick')}
                      </span>
                    )}
                  </>
                ) : (
                  <span className="lp-side__cta">{t('home.battle.pick')}</span>
                )}
              </span>
              <span className="lp-side__bar" aria-hidden="true" />
            </button>
          );
        })}
        <span className="lp-battle__or" aria-hidden="true">
          {t('home.battle.vs')}
        </span>
      </div>
      <div className="lp-battle__foot small">
        <p>{t('home.battle.note')}</p>
        {pick && (
          <button type="button" className="lp-link" onClick={() => setPick(null)}>
            {t('home.battle.again')}
          </button>
        )}
      </div>
    </div>
  );
}
