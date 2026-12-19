'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { Diet } from '@/features/dishes/schemas/diet';
import { defaultCity } from '@/features/geo/schemas/city';
import { t } from '@/i18n';
import { formatRupees } from '@/shared/lib/money';
import { branchPath, places } from '../lib/content';
import { DietGlyph } from './home-marks';

type ModeId = 'craving' | 'restaurant' | 'plan' | 'area';

const modes: readonly ModeId[] = ['craving', 'restaurant', 'plan', 'area'];

type CravingRow = {
  place: string;
  area: string;
  distanceKm: string;
  pricePaise: number;
  lovedPct: number;
  ratings: number;
  diet: Diet;
};

const cravingRows: readonly CravingRow[] = [
  {
    place: places.shahi.name,
    area: places.shahi.area,
    distanceKm: '5.4 km',
    pricePaise: 42_000,
    lovedPct: 82,
    ratings: 1_204,
    diet: 'nonveg',
  },
  {
    place: places.deccanOldCity.name,
    area: places.deccanOldCity.area,
    distanceKm: '1.8 km',
    pricePaise: 36_000,
    lovedPct: 78,
    ratings: 318,
    diet: 'nonveg',
  },
  {
    place: places.hitechBiryani.name,
    area: places.hitechBiryani.area,
    distanceKm: '6.1 km',
    pricePaise: 34_000,
    lovedPct: 64,
    ratings: 219,
    diet: 'nonveg',
  },
];

const restaurantRows = [
  { dish: 'Mutton haleem', diet: 'nonveg' as Diet, pricePaise: 24_000, lovedPct: 74, ratings: 184 },
  { dish: 'Chicken 65', diet: 'nonveg' as Diet, pricePaise: 21_000, lovedPct: 68, ratings: 112 },
  { dish: 'Double ka meetha', diet: 'veg' as Diet, pricePaise: 9_000, lovedPct: 81, ratings: 96 },
] as const;

const planRows = [
  {
    dish: 'Paya with sheermal',
    diet: 'nonveg' as Diet,
    place: `${places.raatKiRasoi.name}, ${places.raatKiRasoi.area}`,
    openTill: 'Open till 03:00',
    pricePaise: 23_000,
    lovedPct: 69,
    ratings: 187,
  },
  {
    dish: 'Irani chai & bun maska',
    diet: 'veg' as Diet,
    place: `${places.qamarOldCity.name}, ${places.qamarOldCity.area}`,
    openTill: 'Open till 23:00',
    pricePaise: 9_000,
    lovedPct: 71,
    ratings: 942,
  },
  {
    dish: 'Ghee roast masala dosa',
    diet: 'veg' as Diet,
    place: `${places.gulmohar.name}, ${places.gulmohar.area}`,
    openTill: 'Open till 01:00',
    pricePaise: 14_000,
    lovedPct: 75,
    ratings: 154,
  },
] as const;

const areaRows = [
  {
    place: places.deccanOldCity.name,
    status: 'Open till 23:30',
    distance: '1.8 km',
    dish: 'Mutton dum biryani',
    diet: 'nonveg' as Diet,
    lovedPct: 78,
  },
  {
    place: places.qamarOldCity.name,
    status: 'Open till 23:00',
    distance: '2.1 km',
    dish: 'Irani chai with Osmania biscuits',
    diet: 'veg' as Diet,
    lovedPct: 71,
  },
  {
    place: places.noorOldCity.name,
    status: 'Open till 23:30',
    distance: '2.4 km',
    dish: 'Double ka meetha',
    diet: 'veg' as Diet,
    lovedPct: 81,
  },
] as const;

export function StartWithDemo() {
  const [active, setActive] = useState<ModeId>('craving');

  return (
    <section id="start-with" className="lp-sec lp-sec--full" aria-labelledby="start-with-title">
      <div className="lp-start container">
        <div className="lp-start__head">
          <h2 id="start-with-title">{t('home.startWith.title')}</h2>
          <p className="lead">{t('home.startWith.lead')}</p>
        </div>

        <div className="lp-start__shell">
          <div className="lp-start__tabs" role="tablist" aria-label={t('home.startWith.tabListLabel')}>
            {modes.map((mode) => (
              <button
                key={mode}
                id={`tab-${mode}`}
                type="button"
                role="tab"
                aria-selected={active === mode}
                aria-controls={`panel-${mode}`}
                className="lp-start__tab"
                onClick={() => setActive(mode)}
              >
                {t(`home.startWith.tabs.${mode}`)}
              </button>
            ))}
          </div>

          <div
            id={`panel-${active}`}
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            className="lp-start__panel"
          >
            {active === 'craving' && (
              <>
                <header className="lp-start__panel-head">
                  <div>
                    <h3>{t('home.startWith.craving.heading')}</h3>
                    <p className="small">{t('home.startWith.craving.sub')}</p>
                  </div>
                </header>
                <ul className="lp-start__rows lp-start__rows--compare">
                  {cravingRows.map((row) => (
                    <li key={row.place} className="lp-start__row" data-diet={row.diet}>
                      <div className="lp-start__cell-main">
                        <DietGlyph diet={row.diet} />
                        <div>
                          <p className="lp-start__name">{row.place}</p>
                          <p className="small">{row.area}</p>
                        </div>
                      </div>
                      <p className="num small lp-start__dist">{row.distanceKm}</p>
                      <p className="num lp-start__price">{formatRupees(row.pricePaise)}</p>
                      <div className="lp-start__verdict">
                        <span className="tag tag--loved num">{row.lovedPct}% loved</span>
                        <span className="small num">{row.ratings.toLocaleString('en-IN')} ratings</span>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="lp-start__foot">
                  <Link href={`/${defaultCity}/search?q=haleem`} className="btn btn--primary">
                    {t('home.startWith.craving.cta')}
                  </Link>
                </div>
              </>
            )}

            {active === 'restaurant' && (
              <>
                <header className="lp-start__panel-head">
                  <div>
                    <h3>{t('home.startWith.restaurant.heading')}</h3>
                    <p className="small">{t('home.startWith.restaurant.sub')}</p>
                  </div>
                </header>
                <ul className="lp-start__rows">
                  {restaurantRows.map((row) => (
                    <li key={row.dish} className="lp-start__row" data-diet={row.diet}>
                      <div className="lp-start__cell-main">
                        <DietGlyph diet={row.diet} />
                        <p className="lp-start__name">{row.dish}</p>
                      </div>
                      <p className="num lp-start__price">{formatRupees(row.pricePaise)}</p>
                      <div className="lp-start__verdict">
                        <span className="tag tag--loved num">{row.lovedPct}% loved</span>
                        <span className="small num">{row.ratings} ratings</span>
                      </div>
                    </li>
                  ))}
                </ul>
                <blockquote className="lp-start__tip">
                  <p className="small lp-start__tip-label">{t('home.startWith.restaurant.tipLabel')}</p>
                  <p>{t('home.startWith.restaurant.tip')}</p>
                </blockquote>
                <div className="lp-start__foot">
                  <Link href={branchPath(places.noorOldCity)} className="btn btn--primary">
                    {t('home.startWith.restaurant.cta')}
                  </Link>
                </div>
              </>
            )}

            {active === 'plan' && (
              <>
                <header className="lp-start__panel-head">
                  <div>
                    <h3>{t('home.startWith.plan.heading')}</h3>
                  </div>
                  <div className="lp-start__filters" aria-label={t('home.startWith.plan.heading')}>
                    <span className="lp-start__filter-pill">{t('home.startWith.plan.filterLate')}</span>
                    <span className="lp-start__filter-pill">{t('home.startWith.plan.filterBudget')}</span>
                  </div>
                </header>
                <ul className="lp-start__rows">
                  {planRows.map((row) => (
                    <li key={row.dish} className="lp-start__row" data-diet={row.diet}>
                      <div className="lp-start__cell-main">
                        <DietGlyph diet={row.diet} />
                        <div>
                          <p className="lp-start__name">{row.dish}</p>
                          <p className="small">
                            {row.place} ({row.openTill})
                          </p>
                        </div>
                      </div>
                      <p className="num lp-start__price">{formatRupees(row.pricePaise)}</p>
                      <div className="lp-start__verdict">
                        <span className="tag tag--loved num">{row.lovedPct}% loved</span>
                        <span className="small num">{row.ratings} ratings</span>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="lp-start__foot">
                  <Link href={`/${defaultCity}/search?q=late`} className="btn btn--primary">
                    {t('home.startWith.plan.cta')}
                  </Link>
                </div>
              </>
            )}

            {active === 'area' && (
              <>
                <header className="lp-start__panel-head">
                  <div>
                    <h3>{t('home.startWith.area.heading')}</h3>
                    <p className="small">{t('home.startWith.area.sub')}</p>
                  </div>
                </header>
                <ul className="lp-start__rows">
                  {areaRows.map((row) => (
                    <li key={row.place} className="lp-start__row" data-diet={row.diet}>
                      <div className="lp-start__cell-main">
                        <DietGlyph diet={row.diet} />
                        <div>
                          <p className="lp-start__name">{row.place}</p>
                          <p className="small">Order: {row.dish}</p>
                        </div>
                      </div>
                      <p className="small num">{row.distance}</p>
                      <p className="small">{row.status}</p>
                      <div className="lp-start__verdict">
                        <span className="tag tag--loved num">{row.lovedPct}% loved</span>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="lp-start__foot">
                  <Link href={`/${defaultCity}`} className="btn btn--primary">
                    {t('home.startWith.area.cta')}
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
