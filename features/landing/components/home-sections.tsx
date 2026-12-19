import { Activity, BadgeIndianRupee, CalendarCheck, Plus, Scale } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { defaultCity } from '@/features/geo/schemas/city';
import { t } from '@/i18n';
import { formatRupees } from '@/shared/lib/money';
import { JsonLd } from '@/shared/ui/json-ld';
import { faqIds } from '../lib/content';
import { DishBattle } from './dish-battle.client';
import { InstallButton } from './install-button.client';

/** Rating weights from MVP-SPEC §6.1: trust weight T0 0.5, T1 1.0; hosted or paid disclosure 0. */
const weights = [
  { key: 'regular', value: 1 },
  { key: 'new', value: 0.5 },
  { key: 'hosted', value: 0 },
] as const;

/** Illustrative daily ratings at one branch; the last day crosses the burst line (4x the usual day). */
const burstDays = [3, 4, 2, 5, 3, 4, 3, 2, 4, 3, 5, 4, 3, 21] as const;
const burstMax = 22;
const burstLine = 14;

export function HomeTrust() {
  return (
    <section id="trust" className="lp-sec lp-sec--full lp-dusk" aria-labelledby="trust-title">
      <div className="lp-trust container">
        <div className="lp-trust__head">
          <h2 id="trust-title">{t('home.trust.title')}</h2>
          <p className="lead">{t('home.trust.lead')}</p>
          <Link href="/guidelines#scores" className="btn btn--glass">
            {t('footer.howScoresWork')}
          </Link>
        </div>

        <article className="lp-tile lp-tile--pay" aria-labelledby="trust-pay">
          <h3 id="trust-pay" className="lp-tile__k">
            <BadgeIndianRupee aria-hidden="true" />
            {t('home.trust.rules.pay.k')}
          </h3>
          <p className="lp-tile__v">{t('home.trust.rules.pay.v')}</p>
          <p className="lp-tile__note">{t('home.trust.rules.pay.note')}</p>
        </article>

        <article className="lp-tile lp-tile--weights" aria-labelledby="trust-weights">
          <h3 id="trust-weights" className="lp-tile__k">
            <Scale aria-hidden="true" />
            {t('home.trust.weights.title')}
          </h3>
          <ul className="lp-weights">
            {weights.map((w) => (
              <li key={w.key} style={{ ['--w' as string]: w.value }}>
                <span>{t(`home.trust.weights.${w.key}`)}</span>
                <span className="num">×{w.value}</span>
                <span className="lp-weights__bar" aria-hidden="true" />
              </li>
            ))}
          </ul>
          <p className="lp-tile__note">{t('home.trust.rules.disclosed.note')}</p>
        </article>

        <article className="lp-tile lp-tile--burst" aria-labelledby="trust-burst">
          <h3 id="trust-burst" className="lp-tile__k">
            <Activity aria-hidden="true" />
            {t('home.trust.rules.fakes.k')}
          </h3>
          <figure className="lp-burst" style={{ ['--line' as string]: burstLine / burstMax }}>
            <ol aria-hidden="true">
              {burstDays.map((n, i) => (
                <li key={i} data-held={n > burstLine} style={{ ['--h' as string]: n / burstMax }} />
              ))}
            </ol>
            <span className="lp-burst__line small" aria-hidden="true">
              {t('home.trust.burst.line')}
            </span>
            <span className="lp-burst__tag small">{t('home.trust.rules.fakes.v')}</span>
            <figcaption className="small">{t('home.trust.burst.chart')}</figcaption>
          </figure>
          <p className="lp-tile__note">{t('home.trust.rules.fakes.note')}</p>
        </article>

        <article className="lp-tile lp-tile--facts" aria-labelledby="trust-facts">
          <div className="lp-tile__text">
            <h3 id="trust-facts" className="lp-tile__k">
              <CalendarCheck aria-hidden="true" />
              {t('home.trust.rules.facts.k')}
            </h3>
            <p className="lp-tile__v lp-tile__v--s">{t('home.trust.rules.facts.v')}</p>
            <p className="lp-tile__note">{t('home.trust.rules.facts.note')}</p>
          </div>
          <div className="lp-receipt">
            <p className="small">{t('home.stackFact.label')}</p>
            <p className="lp-receipt__price num">{formatRupees(36_000)}</p>
            <p className="small">{t('home.stackFact.checked')}</p>
            <p className="lp-receipt__ask">
              <span>{t('home.verdict.stillTrue')}</span>
              <span className="lp-chip">{t('home.verdict.yes')}</span>
              <span className="lp-chip">{t('home.verdict.changed')}</span>
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

export function HomeBattle() {
  return (
    <section className="lp-sec lp-sec--full lp-ember" aria-labelledby="battle-title">
      <div className="lp-battle container">
        <div className="lp-battle__copy">
          <h2 id="battle-title">{t('home.battle.title')}</h2>
          <p className="lead">{t('home.battle.lead')}</p>
        </div>
        <DishBattle />
      </div>
    </section>
  );
}

export function HomeFaq() {
  const items = faqIds.map((id) => ({
    id,
    q: t(`landing.faq.items.${id}.q`),
    a: t(`landing.faq.items.${id}.a`),
  }));
  return (
    <section id="faq" className="lp-sec lp-sec--full lp-sec--white" aria-labelledby="faq-title">
      <JsonLd
        data={{
          '@type': 'FAQPage',
          mainEntity: items.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }}
      />
      <div className="lp-faq container">
        <div className="lp-faq__head">
          <h2 id="faq-title">{t('home.faq.title')}</h2>
          <p className="lead">{t('home.faq.lead')}</p>
          <Link href="/guidelines" className="lp-link">
            {t('footer.guidelines')}
          </Link>
        </div>
        <div className="lp-faq__list">
          {items.map((item) => (
            <details key={item.id}>
              <summary>
                {item.q}
                <Plus aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeClose({ search }: { search: ReactNode }) {
  return (
    <section className="lp-sec lp-sec--full lp-photo-band lp-close" aria-labelledby="close-title">
      <div className="lp-photo-band__bg" data-slot="close">
        <div data-parallax="6">
          <Image src="/landing/chai.jpg" alt="" fill sizes="100vw" />
        </div>
      </div>
      <div className="lp-close__inner container">
        <h2 id="close-title">{t('home.close.title')}</h2>
        <p className="lead">{t('home.close.lead')}</p>
        {search}
        <div className="lp-close__row">
          <Link href={`/${defaultCity}`} className="btn btn--plain">
            {t('home.close.primary')}
          </Link>
          <InstallButton className="btn btn--plain" />
        </div>
      </div>
    </section>
  );
}
