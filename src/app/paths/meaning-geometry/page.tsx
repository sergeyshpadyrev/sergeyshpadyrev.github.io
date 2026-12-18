import type { Metadata } from 'next';

import { getPathConfig, getPathPosts } from '@/lib/paths';
import Overview from '@/screens/Path/Overview';

export const generateMetadata = async (): Promise<Metadata> => {
  const config = await getPathConfig('meaning-geometry');

  return {
    title: config.title,
    description: config.metaDescription,
    alternates: { canonical: '/paths/meaning-geometry/' },
  };
};

export default async function MeaningGeometryPage() {
  const [config, posts] = await Promise.all([
    getPathConfig('meaning-geometry'),
    getPathPosts('meaning-geometry'),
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
