import type { Props } from './types';

const imageDocumentListItem =
  /^- (?=\[[^\]]+\]\(family\/documents\/[^)]+\.(?:avif|gif|jpe?g|png|webp)\))/gim;

const useLogic = (props: Props) => ({
  content: props.content.replace(imageDocumentListItem, ''),
});

export default useLogic;
