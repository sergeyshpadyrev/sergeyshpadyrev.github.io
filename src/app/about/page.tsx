import type { Metadata } from 'next';

import { defaultImage, siteName } from '@/lib/seo';

import About from '@/screens/About';

export const metadata: Metadata = {
  title: 'Обо мне',
  description: 'Биография и деятельность Сергея Шпадырева — инженера и философа.',
  alternates: { canonical: '/about/' },
  openGraph: {
    url: '/about/',
    title: `Обо мне — ${siteName}`,
    description: 'Биография и деятельность Сергея Шпадырева — инженера и философа.',
    images: [{ url: defaultImage, alt: siteName }],
  },
};

export default function AboutPage() {
  return <About />;
}
