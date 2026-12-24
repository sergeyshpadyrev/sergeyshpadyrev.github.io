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

  return (
    <section id="about" className={style.section} aria-labelledby="about-title">
      <h2 id="about-title" className={style.title}>
        Обо мне
      </h2>

      <div className={style.grid}>
        {logic.links.map((link) => (
          <Link key={link.href} href={link.href} className={style.card}>
            <div className={style.cardContent}>
              <h3 className={style.cardTitle}>{link.title}</h3>
              <p className={style.cardDescription}>{link.description}</p>
            </div>
            <span className={style.arrow} aria-hidden="true">
              →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default useRender;
