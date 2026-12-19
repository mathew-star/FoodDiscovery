import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, MessageSquare } from 'lucide-react';
import { defaultCity } from '@/features/geo/schemas/city';
import { t } from '@/i18n';
import { branchPath, places } from '../lib/content';

const chaiStops = [
  places.qamarOldCity,
  places.abidsChai,
  places.noorOldCity,
] as const;

export function CommunitySpotlight() {
  return (
    <section id="community" className="lp-sec lp-sec--full lp-sec--pale" aria-labelledby="community-title">
      <div className="lp-community container">
        <div className="lp-community__head">
          <div className="lp-community__copy">
            <h2 id="community-title">{t('home.community.title')}</h2>
            <p className="lead">{t('home.community.lead')}</p>
          </div>
          <Link href={`/${defaultCity}`} className="btn btn--primary">
            {t('home.community.cta')}
          </Link>
        </div>

        <div className="lp-community__grid">
          <article className="lp-community__lead" aria-labelledby="community-q-title">
            <div className="lp-community__kicker">
              <MessageSquare aria-hidden="true" />
              <span>{t('home.community.questionLabel')}</span>
            </div>
            <h3 id="community-q-title" className="lp-community__question">
              {t('home.community.question')}
            </h3>
            <div className="lp-community__answer">
              <p className="small lp-community__answer-label">{t('home.community.answerLabel')}</p>
              <p>{t('home.community.answer')}</p>
              <Link href={branchPath(places.gulmohar)} className="lp-link">
                {t('home.community.answerLink')}
              </Link>
            </div>
          </article>

          <div className="lp-community__side">
            <article className="lp-community__collection" aria-labelledby="community-list-title">
              <div className="lp-community__thumb" data-slot="community-chai">
                <Image
                  src="/landing/chai.jpg"
                  alt={t('home.alt.chai')}
                  fill
                  sizes="(max-width: 60rem) 100vw, 480px"
                />
              </div>
              <div className="lp-community__collection-body">
                <p className="small">{t('home.community.listLabel')}</p>
                <h3 id="community-list-title">{t('home.community.listTitle')}</h3>
                <ol className="lp-community__stops">
                  {chaiStops.map((stop, idx) => (
                    <li key={stop.slug}>
                      <span className="num small">{String(idx + 1).padStart(2, '0')}</span>
                      <span>{stop.name}</span>
                      <span className="small">{stop.area}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </article>

            <aside className="lp-community__trust" aria-label={t('home.community.trustLabel')}>
              <CheckCircle2 aria-hidden="true" />
              <div>
                <p className="lp-community__trust-title">{t('home.community.trustTitle')}</p>
                <p className="small">{t('home.community.trustDetail')}</p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
