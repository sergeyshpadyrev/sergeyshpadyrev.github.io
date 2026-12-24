import Image from 'next/image';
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
    <main className={style.main}>
      <div className={style.glowLeft} />
      <div className={style.glowRight} />
      <div className={style.glowBottom} />

      <div className={style.container}>
        <header className={style.header}>
          <Link href="/" className="nav-pill">
            ← На главную
          </Link>
          <h1 className={style.pageTitle}>Обо мне</h1>
        </header>

        <section className={style.card}>
          <div className={style.avatarWrapper}>
            <div className={style.avatarBg} />
            <Image
              src="/images/avatar.webp"
              alt={logic.name}
              width={288}
              height={384}
              priority
              className={style.avatar}
            />
          </div>

          <div className={style.content}>
            <div className={style.nameBlock}>
              <h2 className={style.name}>{logic.name}</h2>
              <p className={style.role}>{logic.role}</p>
            </div>

            <div className={style.biography}>
              {logic.biography.map((paragraph) => (
                <p key={paragraph} className={style.paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default useRender;
