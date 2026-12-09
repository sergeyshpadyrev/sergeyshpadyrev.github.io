import type { PathMaterial, PathSection } from '@/lib/paths';
import type { NoteSummary } from '@/lib/notes';
import type { PostSummary } from '@/lib/posts';

export interface Props {
  title: string;
  mainPost: PostSummary;
  sections: PathSection[];
  additionalPosts: PostSummary[];
  notes: NoteSummary[];
  additionalMaterials: PathMaterial[];
}
