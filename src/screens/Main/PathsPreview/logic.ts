import type { Props } from './types';

const useLogic = (props: Props) => ({
  paths: props.paths.filter((path) => path.href !== '/paths/consciousness'),
});

export default useLogic;
