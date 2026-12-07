import Link from 'next/link';

import type useLogic from './logic';
import type useStyle from './style';
import type { Props } from './types';

const useRender = (
  props: Props,
  logic: ReturnType<typeof useLogic>,
  style: ReturnType<typeof useStyle>
) => {
  void props;
  void logic;

  return (
    <section className={style.section}>
      <div className={style.content}>
        <h2 className={style.title}>Манифест моей деятельности</h2>
        <p className={style.description}>
          Свою деятельность я основываю на сформулированном мною манифесте
        </p>
      </div>
      <Link href="/manifest" className={style.button}>
        Открыть манифест
      </Link>
    </section>
  );
};

export default useRender;
