import type { Props } from './types';

const useLogic = (props: Props) => {
  const {
    additionalMaterials = [],
    additionalPostTrailingSlash = false,
    notes = [],
    reduceMotion = false,
    sections = [],
  } = props;

  const postHref = (id: string, trailingSlash = false) =>
    `/posts/${id}${trailingSlash ? '/' : ''}`;

  return {
    additionalMaterials,
    additionalPostTrailingSlash,
    notes,
    postHref,
    reduceMotion,
    sections,
  };
};

export default useLogic;
