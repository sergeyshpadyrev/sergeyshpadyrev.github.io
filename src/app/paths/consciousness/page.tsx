import type { Metadata } from 'next';

import { getPathConfig, getPathPosts } from '@/lib/paths';
import Overview from '@/screens/Path/Overview';

export const generateMetadata = async (): Promise<Metadata> => {
  const config = await getPathConfig('consciousness');

  return {
    title: config.title,
    description: config.metaDescription,
    alternates: { canonical: '/paths/consciousness/' },
  };
};

export default async function ConsciousnessPage() {
  const [config, posts] = await Promise.all([
    getPathConfig('consciousness'),
    getPathPosts('consciousness'),
  ]);

  return (
    <Overview
      title={config.title}
      mainPost={posts.mainPost}
      additionalPosts={posts.additionalPosts}
      additionalPostTrailingSlash
      reduceMotion
    />
  );
}
