import Image from 'next/image';
import type { ReactNode } from 'react';

import type useLogic from './logic';
import type useStyle from './style';
import type { Props } from './types';

const useRender = (
  props: Props,
  logic: ReturnType<typeof useLogic>,
  style: ReturnType<typeof useStyle>
) => {
  void props;

  const renderLayer = (
    circle: (typeof logic.communityCircles)[number],
    layerClassName: string,
    children: ReactNode
  ) => (
    <div className={`${style.layer} ${layerClassName}`}>
      {children}
      <div className={style.layerContent}>
        <div className={style.layerHeader}>
          <h3 className={style.layerTitle}>{circle.name}</h3>
          <p className={style.layerDescription}>{circle.description}</p>
        </div>
        <div className={style.links}>
          {circle.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              aria-label={
                'accessibleLabel' in link
                  ? `${link.accessibleLabel} — откроется в новой вкладке`
                  : `${link.label} — откроется в новой вкладке`
              }
              className={style.link}
            >
              <span>{link.label}</span>
              <span className={style.arrow} aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );

  const [companions, supporters, readers, outerCircle] = logic.communityCircles;

  return (
    <section id="channels" className={style.section} aria-labelledby="community-title">
      <div className={style.titleGroup}>
        <h2 id="community-title" className={style.title}>
          Сообщество
        </h2>
        <p className={style.intro}>
          Чем ближе слой к сердцевине, тем теснее наше общение. Выберите подходящее пространство.
        </p>
      </div>

      <div className={style.onion}>
        {renderLayer(
          outerCircle,
          style.outerLayer,
          renderLayer(
            readers,
            style.readerLayer,
            renderLayer(
              supporters,
              style.supporterLayer,
              renderLayer(
                companions,
                style.companionLayer,
                <div className={style.center}>
                  <Image
                    src="/images/avatar.webp"
                    alt="Сергей Шпадырев"
                    width={288}
                    height={384}
                    className={style.avatar}
                  />
                  <div>
                    <p className={style.centerName}>Сергей Шпадырев</p>
                    <p className={style.centerCaption}>Лидер сообщества</p>
                  </div>
                </div>
              )
            )
          )
        )}
      </div>
    </section>
  );
};

export default useRender;
