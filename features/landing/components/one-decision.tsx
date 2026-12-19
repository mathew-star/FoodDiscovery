import Image from 'next/image';
import Link from 'next/link';
import { Clock, MapPin } from 'lucide-react';
import { defaultCity } from '@/features/geo/schemas/city';
import { t } from '@/i18n';
import { formatRupees } from '@/shared/lib/money';
import { DietGlyph } from './home-marks';

const verdictSegments = [
  { key: 'loved', pct: 78 },
  { key: 'good', pct: 16 },
  { key: 'okay', pct: 4 },
  { key: 'skip', pct: 2 },
] as const;

export function OneDecision() {
  return (
    <section id="one-decision" className="lp-sec lp-sec--full lp-sec--pale" aria-labelledby="one-decision-title">
      <div className="lp-decision container">
        <div className="lp-decision__head">
          <h2 id="one-decision-title">{t('home.oneDecision.title')}</h2>
          <p className="lead">{t('home.oneDecision.lead')}</p>
        </div>

        <div className="lp-decision__grid">
          <figure className="lp-decision__media" data-slot="one-decision-biryani">
            <Image
              src="/landing/biryani.jpg"
              alt={t('home.alt.biryani')}
              fill
              sizes="(max-width: 60rem) 100vw, 640px"
            />
            <div className="lp-decision__status">
              <span className="lp-decision__status-open">{t('home.oneDecision.hoursValue')}</span>
              <span className="lp-decision__status-check">
                <Clock aria-hidden="true" />
                {t('home.oneDecision.confirmed')}
              </span>
            </div>
            <figcaption className="lp-decision__caption">{t('home.oneDecision.photoNote')}</figcaption>
          </figure>

          <article className="lp-decision__panel" data-diet="nonveg" aria-labelledby="one-decision-dish">
            <header className="lp-decision__top">
              <div className="lp-decision__heading">
                <div className="lp-decision__title-row">
                  <DietGlyph diet="nonveg" />
                  <h3 id="one-decision-dish">{t('home.oneDecision.dish')}</h3>
                </div>
                <p className="lp-decision__branch small">
                  <MapPin aria-hidden="true" />
                  <span>{t('home.oneDecision.branch')}</span>
                </p>
              </div>
              <div className="lp-decision__price-block">
                <p className="lp-decision__price num">{formatRupees(36_000)}</p>
                <p className="small">{t('home.oneDecision.priceLabel')}</p>
              </div>
            </header>

            <div className="lp-decision__verdict">
              <div className="lp-decision__verdict-head">
                <span className="lp-decision__score num">{t('home.oneDecision.verdictValue')}</span>
                <span className="small num">{t('home.oneDecision.ratingCount')}</span>
              </div>
              <div className="lp-decision__bar" aria-hidden="true">
                {verdictSegments.map((seg) => (
                  <span
                    key={seg.key}
                    data-verdict={seg.key}
                    style={{ ['--seg' as string]: `${seg.pct}%` }}
                  />
                ))}
              </div>
            </div>

            <blockquote className="lp-decision__quote">
              <p>{t('home.oneDecision.quote')}</p>
              <footer className="small">{t('home.oneDecision.quoteAuthor')}</footer>
            </blockquote>

            <div className="lp-decision__actions">
              <Link href={`/${defaultCity}/dish/mutton-dum-biryani`} className="btn btn--primary">
                {t('home.oneDecision.cta')}
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
