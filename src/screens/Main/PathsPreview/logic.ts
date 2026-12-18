import type { Props } from './types';

const useLogic = (props: Props) => ({
  paths: props.paths.slice(0, 2),
});

export default useLogic;
