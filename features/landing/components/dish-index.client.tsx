'use client';

import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { defaultCity } from '@/features/geo/schemas/city';
import { t, type MessageKey } from '@/i18n';
import { cravings } from '../lib/content';
import { DietGlyph } from './home-marks';

/* Dishes without a photograph show a labelled stand-in; add files to public/landing/ and list them here. */
const dishPhotos: Partial<Record<string, { src: string; alt: MessageKey }>> = {
  'mutton-dum-biryani': { src: '/landing/biryani.jpg', alt: 'home.alt.biryani' },
  'irani-chai': { src: '/landing/chai.jpg', alt: 'home.alt.chai' },
  'paya-nihari': { src: '/landing/paya.jpg', alt: 'home.alt.paya' },
};

const pad = (n: number) => String(n + 1).padStart(2, '0');

/**
 * The city's dishes as an index: hovering or focusing a row brings its photograph up on the stage.
 * Every row is a plain link, so the list works without the stage (phones, no script).
 */
export function DishIndex() {
  const [[active, prev], setShots] = useState<[number, number | null]>([0, null]);
  const setActive = (index: number) =>
    setShots(([current]) => (current === index ? [current, null] : [index, current]));
  const current = cravings[active] ?? cravings[0];

  return (
    <section id="dishes" className="lp-sec lp-sec--full" aria-labelledby="dishes-title">
      <div className="lp-index container">
        <div className="lp-index__list">
          <div className="lp-index__head">
            <h2 id="dishes-title">{t('home.cravings.title')}</h2>
            <p className="lead">{t('home.cravings.lead')}</p>
          </div>
          <ol>
            {cravings.map((craving, index) => {
              const photo = dishPhotos[craving.slug];
              return (
                <li key={craving.slug} data-diet={craving.diet} data-active={index === active}>
                  <Link
                    href={`/${defaultCity}/dish/${craving.slug}`}
                    className="lp-index__row"
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                  >
                    <span className="lp-index__num small num" aria-hidden="true">
                      {pad(index)}
                    </span>
                    <span className="lp-index__thumb" data-slot={craving.slug} aria-hidden="true">
                      {photo && <Image src={photo.src} alt="" fill sizes="64px" />}
                    </span>
                    <span className="lp-index__dish">
                      <span className="lp-index__name">{craving.dish}</span>
                      <span className="lp-index__place small">
                        <DietGlyph diet={craving.diet} />
                        {t('home.cravings.best', { place: `${craving.place.name}, ${craving.place.area}` })}
                      </span>
                    </span>
                    <span className="lp-index__score">
                      {craving.lovedPct === null ? (
                        <span className="small">{t('home.cravings.new')}</span>
                      ) : (
                        <span className="tag tag--loved num">
                          {t('home.common.lovedBy', { pct: craving.lovedPct })}
                        </span>
                      )}
                    </span>
                    <ArrowUpRight aria-hidden="true" className="lp-index__go" />
                  </Link>
                </li>
              );
            })}
          </ol>
          <p className="lp-index__foot small">
            <span>{t('home.cravings.sample')}</span>
            <Link href={`/${defaultCity}`} className="lp-link">
              {t('home.cravings.all')}
            </Link>
          </p>
        </div>
        <figure className="lp-index__stage" aria-hidden="true">
          <div className="lp-index__frame">
            {cravings.map((craving, index) => {
              const photo = dishPhotos[craving.slug];
              return (
                <div
                  key={craving.slug}
                  className="lp-index__shot"
                  data-slot={craving.slug}
                  data-active={index === active}
                  data-prev={index === prev}
                >
                  {photo ? (
                    <Image src={photo.src} alt="" fill sizes="(max-width: 60rem) 0px, 560px" />
                  ) : (
                    <span className="lp-index__standin">
                      <span>{craving.dish}</span>
                      <span className="small">
                        {craving.place.name}, {craving.place.area}
                      </span>
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          {current && (
            <figcaption className="small">
              <span>{current.dish}</span>
              <span>
                {current.place.name}, {current.place.area}
              </span>
            </figcaption>
          )}
        </figure>
      </div>
    </section>
  );
}
