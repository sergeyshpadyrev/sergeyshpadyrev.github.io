import type { Metadata } from 'next';

import { getFamily } from '@/lib/family';
import Family from '@/screens/Family';

export const metadata: Metadata = {
  title: 'Семейное древо',
  description: 'Семейное древо и архивные материалы семьи Шпадыревых.',
  alternates: { canonical: '/family/' },
};

export default async function FamilyPage() {
  const content = await getFamily();

  return <Family content={content} />;
}
