import type { PathMaterial, PathSection } from '@/lib/paths';
import type { NoteSummary } from '@/lib/notes';
import type { PostSummary } from '@/lib/posts';

export interface Props {
  title: string;
  mainPost: PostSummary;
  additionalPosts: PostSummary[];
  sections?: PathSection[];
  notes?: NoteSummary[];
  additionalMaterials?: PathMaterial[];
  pathTextHref?: string;
  additionalPostTrailingSlash?: boolean;
  reduceMotion?: boolean;
}
