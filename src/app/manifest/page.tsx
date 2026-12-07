import type { Metadata } from 'next';

import { getManifest } from '@/lib/manifest';
import Manifest from '@/screens/Manifest';

export const metadata: Metadata = {
  title: 'Манифест',
  alternates: { canonical: '/manifest/' },
};

export default async function ManifestPage() {
  const content = await getManifest();

  return <Manifest content={content} />;
}
