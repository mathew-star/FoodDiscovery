import type { Metadata } from 'next';
import { HomePage } from '@/features/landing/components/home-page';
import { t } from '@/i18n';

export const metadata: Metadata = {
  title: { absolute: t('landing.metaTitle') },
  description: t('app.description'),
  alternates: { canonical: '/' },
};

export default function LandingPage() {
  return <HomePage />;
}
