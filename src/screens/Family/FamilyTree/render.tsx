import { nodes, edges, width, height } from './layout';
import type useLogic from './logic';
import type useStyle from './style';
import type { Props } from './types';

const year = (date?: string) => date?.match(/\d{4}/)?.[0];

const useRender = (_: Props, logic: ReturnType<typeof useLogic>, styles: ReturnType<typeof useStyle>) => {
  const { viewport, zoom, resize, active, related, setHover, selected, setSelected, reset } = logic;

  return (
    <section aria-label="Родственные связи" className="rounded-3xl border border-white bg-white/60 shadow-xl shadow-black/5"
      onKeyDown={event => { if (event.key === 'Escape') reset(); }}>
      <div className="flex flex-wrap justify-end gap-2 p-3 sm:p-5">
        <button type="button" className="nav-pill cursor-pointer" onClick={reset}>Всё дерево</button>
        <button type="button" className="nav-pill cursor-pointer disabled:opacity-40" aria-label="Уменьшить" disabled={zoom <= 1}
          onClick={() => resize(Math.max(1, zoom / 1.6))}>−</button>
        <button type="button" className="nav-pill cursor-pointer disabled:opacity-40" aria-label="Увеличить" disabled={zoom >= 16}
          onClick={() => resize(Math.min(16, zoom * 1.6))}>+</button>
      </div>
      <div ref={viewport} className="overflow-auto rounded-3xl" style={{ maxHeight: zoom > 1 ? '75svh' : undefined }}>
        <div className={styles.canvas} style={{ width: `${zoom * 100}%`, aspectRatio: `${width}/${height}` }}>
          <svg aria-hidden="true" className="absolute inset-0 w-full" viewBox={`0 0 ${width} ${height}`} fill="none">
            {edges.map(({ from, to, path, skipped }) => {
              const lit = active?.id === from || active?.id === to;
              return <path key={`${from}-${to}`} d={path} vectorEffect="non-scaling-stroke"
                strokeDasharray={skipped ? '5 4' : undefined} strokeWidth={lit ? 3 : 1.2}
                stroke={lit ? '#b24a19' : active ? '#dedad0' : '#8a9078'} />;
            })}
          </svg>
          {nodes.map(person => (
            <button type="button" key={person.id} className={styles.card}
              style={{ left: `${person.x / width * 100}%`, top: `${person.y / height * 100}%` }}
              data-state={person === active ? 'active' : related.has(person.id) ? 'related' : undefined}
              aria-pressed={selected === person.id}
              onPointerEnter={event => { if (event.pointerType === 'mouse') setHover(person.id); }}
              onPointerLeave={() => setHover('')}
              onFocus={event => { if (event.target.matches(':focus-visible')) setHover(person.id); }}
              onBlur={() => setHover('')}
              onClick={() => setSelected(selected === person.id ? '' : person.id)}>
              {person.name}
              {person.birth && <span>{year(person.birth) ?? 'XVII век'}{person.death && ` — ${year(person.death)}`}</span>}
            </button>
          ))}
        </div>
      </div>
      <div className="pointer-events-none sticky bottom-0 z-10 flex min-h-24 items-center justify-center p-2 text-center text-sm">
        {active ? <div className="rounded-2xl bg-[#234438] px-5 py-3 text-white shadow-xl">
          <strong className="block text-base">{active.name}</strong>
          {active.alias && <em className="block">{active.alias}</em>}
          {active.birth && <div>р. {active.birth}</div>}
          {active.death && <div>у. {active.death}</div>}
        </div> : <p className="rounded-xl bg-white/90 px-4 py-2">Наведите курсор или нажмите на карточку, чтобы подсветить связи.</p>}
      </div>
    </section>
  );
};

export default useRender;
