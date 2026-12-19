'use client';

import { BadgeCheck, ChevronRight, Navigation, Pause, Play, Search, ThumbsUp } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { sentiments } from '@/features/ratings/schemas/sentiment';
import { contextChipLabelKey, type ContextChipId } from '@/features/search/schemas/context-chips';
import { t } from '@/i18n';
import { formatRupees } from '@/shared/lib/money';
import { biryaniBoard, storyReviewIds, storyReviews, storyShares, xray } from '../lib/content';
import { DietGlyph, VerdictTag } from './home-marks';

const sceneIds = ['search', 'dish', 'reviews', 'place'] as const;
type SceneId = (typeof sceneIds)[number];

const km = (value: number) => value.toLocaleString('en-IN', { maximumFractionDigits: 1 });
const dish = xray.rows[0];
const chipKeys: ContextChipId[] = ['open-now', 'under-300', 'within-3km'];

/** A finger press: a ring that lands on the element it sits in, timed by the scene's CSS. */
const Tap = () => <i className="lp-tap" aria-hidden="true" />;

function SearchScene() {
  return (
    <>
      <p className="lp-ph-brand">{t('app.name')}</p>
      <p className="lp-ph-field">
        <Search aria-hidden="true" />
        <span className="lp-ph-typed">{t('home.pipe.search.query')}</span>
        <i aria-hidden="true" />
      </p>
      <ul className="lp-ph-card lp-ph-in">
        {(['s1', 's2', 's3'] as const).map((key, index) => (
          <li key={key} className={index === 0 ? 'lp-ph-row lp-ph-hit' : 'lp-ph-row'}>
            <strong>{t(`home.pipe.search.${key}`)}</strong>
            <span className="lp-ph-meta">{t(`home.pipe.search.${key}meta`)}</span>
            {index === 0 && <Tap />}
          </li>
        ))}
      </ul>
      <p className="lp-ph-chips lp-ph-in">
        {chipKeys.map((key) => (
          <span key={key}>{t(contextChipLabelKey[key])}</span>
        ))}
      </p>
    </>
  );
}

function DishScene() {
  return (
    <div className="lp-ph-scroll">
      <div className="lp-ph-photo">
        <Image src="/landing/biryani.jpg" alt={t('home.alt.biryani')} fill sizes="320px" />
      </div>
      <p className="lp-ph-title">
        <DietGlyph diet="nonveg" />
        {dish?.dish}
      </p>
      <p className="lp-ph-meta">{t('home.story.dish.verdicts')}</p>
      <p className="lp-ph-split" aria-hidden="true">
        {sentiments.map((verdict) => (
          <span key={verdict} data-verdict={verdict} style={{ flexGrow: storyShares[verdict] }} />
        ))}
      </p>
      <ul className="lp-ph-legend">
        {sentiments.map((verdict) => (
          <li key={verdict} data-verdict={verdict}>
            <VerdictTag verdict={verdict} />
            <span className="num">{storyShares[verdict]}%</span>
          </li>
        ))}
      </ul>
      <p className="lp-ph-meta">{t('home.story.dish.best')}</p>
      <ol className="lp-ph-card">
        {biryaniBoard.slice(0, 3).map((entry, index) => (
          <li key={entry.place.slug} className={index === 0 ? 'lp-ph-row lp-ph-hit' : 'lp-ph-row'}>
            <span>
              <strong>{entry.place.name}</strong>
              <span className="lp-ph-meta">
                {entry.place.area}, {t('home.story.place.km', { km: km(entry.distanceKm) })}
              </span>
            </span>
            <span className="tag tag--loved num">{t('home.common.lovedBy', { pct: entry.lovedPct })}</span>
            {index === 0 && <Tap />}
          </li>
        ))}
      </ol>
    </div>
  );
}

function ReviewsScene() {
  return (
    <div className="lp-ph-scroll">
      <p className="lp-ph-meta">{xray.place.name}</p>
      <p className="lp-ph-title">{t('home.story.reviews.title')}</p>
      <ul className="lp-ph-reviews">
        {storyReviewIds.map((id) => {
          const review = storyReviews[id];
          return (
            <li key={id} className="lp-ph-review lp-ph-in">
              <span className="lp-ph-who">
                <span className="lp-ph-avatar" aria-hidden="true">
                  {review.user.charAt(1).toUpperCase()}
                </span>
                <span>
                  <strong>{review.user}</strong>
                  {review.founding && (
                    <span className="lp-ph-meta lp-ph-badge">
                      <BadgeCheck aria-hidden="true" />
                      {t('home.story.reviews.founding')}
                    </span>
                  )}
                </span>
                <VerdictTag verdict={review.verdict} />
              </span>
              <p>{t(`home.story.reviews.${id}`)}</p>
              <span className="lp-ph-foot">
                <span className="lp-ph-meta">
                  <ThumbsUp aria-hidden="true" />
                  {t('home.story.reviews.helpful', { n: review.helpful })}
                </span>
                {review.disclosed && (
                  <span className="tag tag--okay">{t('home.story.reviews.disclosed')}</span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="lp-ph-btn">
        {t('home.story.reviews.place')}
        <ChevronRight aria-hidden="true" />
        <Tap />
      </p>
    </div>
  );
}

function PlaceScene() {
  return (
    <>
      <div className="lp-ph-place">
        <Image src="/landing/paya.jpg" alt={t('home.alt.paya')} fill sizes="320px" />
        <p>
          <strong>{xray.place.name}</strong>
          <span>
            {xray.place.area}, {t('home.story.place.km', { km: km(xray.distanceKm) })}
          </span>
          <span className="lp-ph-open">{t('home.common.openTill', { time: xray.openTill })}</span>
        </p>
      </div>
      <p className="lp-ph-meta">{t('home.story.place.order')}</p>
      <ol className="lp-ph-card">
        {xray.rows.slice(0, 4).map((row) => (
          <li key={row.dish} className="lp-ph-row lp-ph-in">
            <strong>
              <DietGlyph diet={row.diet} />
              {row.dish}
            </strong>
            <span className="lp-ph-meta num">{formatRupees(row.pricePaise)}</span>
          </li>
        ))}
      </ol>
      <p className="lp-ph-row lp-ph-skip lp-ph-in">
        <span>
          {t('home.story.place.skip')}: {xray.skip.dish}
        </span>
        <VerdictTag verdict="skip" />
      </p>
      <p className="lp-ph-btn lp-ph-btn--go">
        <Navigation aria-hidden="true" />
        {t('home.story.place.directions')}
        <Tap />
      </p>
    </>
  );
}

const scenes: Record<SceneId, () => ReactNode> = {
  search: SearchScene,
  dish: DishScene,
  reviews: ReviewsScene,
  place: PlaceScene,
};

/**
 * The hero's phone: a sample session that searches a dish, ranks its places, reads the verdicts and
 * opens the place, with the taps shown. It plays only while on screen and never under reduced
 * motion, where the next button steps through the screens instead.
 */
export function AppStory() {
  const [active, setActive] = useState<SceneId>('search');
  const [canPlay, setCanPlay] = useState(false);
  const [inView, setInView] = useState(true);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setCanPlay(!reduce.matches);
    sync();
    reduce.addEventListener('change', sync);
    const io = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? false), {
      threshold: 0.3,
    });
    if (root.current) io.observe(root.current);
    return () => {
      reduce.removeEventListener('change', sync);
      io.disconnect();
    };
  }, []);

  const index = sceneIds.indexOf(active);
  const next = () => setActive(sceneIds[(index + 1) % sceneIds.length] ?? 'search');
  const playing = canPlay && inView && !paused;
  const Scene = scenes[active];

  return (
    <div
      ref={root}
      className="lp-story"
      data-playing={playing}
      data-motion={canPlay}
      role="group"
      aria-label={t('home.story.label')}
    >
      <div className="lp-phone">
        <div className="lp-phone__screen">
          <span className="lp-phone__bars" aria-hidden="true">
            {sceneIds.map((id, i) => (
              <span key={id} data-state={i < index ? 'done' : i === index ? 'now' : 'next'}>
                {i === index && <span key={active} data-scene={active} onAnimationEnd={next} />}
              </span>
            ))}
          </span>
          <div key={active} className="lp-phone__scene" data-scene={active}>
            <Scene />
          </div>
        </div>
      </div>
      <div className="lp-story__ctrl">
        <p>
          <span className="num">{t('home.story.count', { n: index + 1 })}</span>
          <strong>{t(`home.story.scenes.${active}`)}</strong>
        </p>
        {canPlay && (
          <button
            type="button"
            className="lp-story__btn"
            aria-label={paused ? t('home.story.play') : t('home.story.pause')}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          </button>
        )}
        <button type="button" className="lp-story__btn" aria-label={t('home.story.next')} onClick={next}>
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
