import type { Props } from './types';

const useLogic = (props: Props) => {
  return {
    paths: props.paths.map((path, index) => ({
      ...path,
      centered: props.paths.length % 2 === 1 && index === props.paths.length - 1,
    })),
  };
};

export default useLogic;
