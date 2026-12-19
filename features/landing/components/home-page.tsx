import { MapPin, Search } from 'lucide-react';
import { Barlow_Condensed, Inter } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import { defaultCity } from '@/features/geo/schemas/city';
import { t } from '@/i18n';
import '../styles/landing.css';
import { AppStory } from './app-story.client';
import { CommunitySpotlight } from './community-spotlight';
import { DishIndex } from './dish-index.client';
import { HomeBattle, HomeClose, HomeFaq, HomeTrust } from './home-sections';
import { OneDecision } from './one-decision';
import { PageMotion } from './page-motion.client';
import { StartWithDemo } from './start-with-demo.client';
import { VerdictPicker } from './verdict-picker.client';

const barlow = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700'],
  display: 'swap',
  variable: '--font-barlow',
});
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });

const searchPath = `/${defaultCity}/search`;
const quick = ['biryani', 'haleem', 'chai', 'late'] as const;

export function HeroSearch({ id }: { id: string }) {
  return (
    <form id={id} className="lp-search" role="search" action={searchPath}>
      <Search aria-hidden="true" />
      <label htmlFor={`${id}-q`} className="visually-hidden">
        {t('home.hero.searchLabel')}
      </label>
      <input
        id={`${id}-q`}
        type="search"
        name="q"
        placeholder={t('home.hero.placeholder')}
        autoComplete="off"
        enterKeyHint="search"
      />
      <button type="submit" className="btn btn--primary">
        {t('home.hero.submit')}
      </button>
    </form>
  );
}

const navLinks = [
  { href: '#dishes', label: 'home.nav.dishes' },
  { href: '#verdicts', label: 'home.nav.how' },
  { href: '#faq', label: 'home.nav.faq' },
] as const;

function HomeNav() {
  return (
    <header className="lp-nav">
      <nav className="lp-nav__bar container" aria-label={t('home.nav.label')}>
        <Link href="/" className="lp-wordmark" aria-label={t('home.nav.home')}>
          {t('app.name')}
        </Link>
        <ul className="lp-nav__links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{t(link.label)}</a>
            </li>
          ))}
        </ul>
        <span className="lp-city">
          <MapPin aria-hidden="true" />
          {t('home.nav.city')}
        </span>
        <Link href={`/${defaultCity}`} className="btn lp-nav__cta">
          {t('home.nav.explore')}
        </Link>
        <Link href={searchPath} className="lp-nav__search" aria-label={t('home.nav.search')}>
          <Search aria-hidden="true" />
        </Link>
      </nav>
    </header>
  );
}

function HomeHero() {
  return (
    <section id="hero" className="lp-hero lp-dusk" aria-labelledby="hero-title">
      <div className="lp-hero__media" aria-hidden="true">
        <Image src="/landing/biryani.jpg" alt="" fill priority sizes="100vw" />
      </div>
      <div className="lp-hero__grid container">
        <div className="lp-hero__copy">
          <h1 id="hero-title">{t('home.hero.title')}</h1>
          <p className="lead">{t('home.hero.lead')}</p>
          <HeroSearch id="hero-search" />
          <div className="lp-quick">
            <p className="small">{t('home.hero.quick')}</p>
            <ul className="small">
              {quick.map((key) => {
                const term = t(`home.hero.chips.${key}`);
                return (
                  <li key={key}>
                    <Link href={`${searchPath}?q=${encodeURIComponent(term.toLowerCase())}`}>{term}</Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <AppStory />
      </div>
    </section>
  );
}

function HomeVerdicts() {
  return (
    <section id="verdicts" className="lp-sec lp-sec--full lp-sign" aria-labelledby="verdicts-title">
      <div className="lp-verdicts container">
        <div className="lp-verdicts__head">
          <h2 id="verdicts-title">{t('home.verdict.title')}</h2>
          <p className="lead">{t('home.verdict.lead')}</p>
        </div>
        <VerdictPicker />
      </div>
    </section>
  );
}

const footerLinks = {
  explore: [
    { label: 'home.nav.explore', href: `/${defaultCity}` },
    { label: 'home.footer.saved', href: '/saved' },
    { label: 'home.footer.signIn', href: '/login' },
  ],
  company: [
    { label: 'footer.about', href: '/about' },
    { label: 'footer.guidelines', href: '/guidelines' },
    { label: 'footer.howScoresWork', href: '/guidelines#scores' },
  ],
} as const;

function HomeFooter() {
  return (
    <footer className="lp-footer lp-dusk">
      <div className="container">
        <div className="lp-footer__grid">
          <p className="lp-footer__line">{t('home.footer.line')}</p>
          {(['explore', 'company'] as const).map((group) => (
            <nav key={group} aria-labelledby={`footer-${group}`}>
              <h2 id={`footer-${group}`} className="small">
                {t(`home.footer.${group}`)}
              </h2>
              <ul>
                {footerLinks[group].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{t(link.label)}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="lp-footer__mast" data-mark={t('app.name')} aria-hidden="true" />
        <div className="lp-footer__legal small">
          <p>{t('home.footer.promise')}</p>
          <p>{t('app.fullName')}</p>
        </div>
      </div>
    </footer>
  );
}

/** Phones only (CSS): a thumb-reach bar under the page. */
function MobileBar() {
  return (
    <nav className="lp-mbar" aria-label={t('home.mobile.label')}>
      <Link href={searchPath} className="btn btn--quiet">
        <Search aria-hidden="true" />
        {t('home.mobile.search')}
      </Link>
      <Link href={`/${defaultCity}`} className="btn btn--primary">
        {t('home.mobile.explore')}
      </Link>
    </nav>
  );
}

/** The home page. Its look (features/landing/styles) is scoped to `.lp` so the app's tokens stay untouched. */
export function HomePage() {
  return (
    <div className={`lp ${barlow.variable} ${inter.variable}`}>
      <HomeNav />
      <main id="main" tabIndex={-1}>
        <HomeHero />
        <OneDecision />
        <StartWithDemo />
        <DishIndex />
        <HomeVerdicts />
        <CommunitySpotlight />
        <HomeTrust />
        <HomeBattle />
        <HomeFaq />
        <HomeClose search={<HeroSearch id="close-search" />} />
      </main>
      <HomeFooter />
      <MobileBar />
      <PageMotion />
    </div>
  );
}
