import { useRef, useState } from 'react';
import { edges, nodes, width, height } from './layout';

const useLogic = () => {
  const viewport = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [hover, setHover] = useState('');
  const [selected, setSelected] = useState('');
  const active = nodes.find(person => person.id === (hover || selected));
  const related = new Set(edges.flatMap(({ from, to }) =>
    from === active?.id ? [to] : to === active?.id ? [from] : []));

  const resize = (next: number) => {
    const box = viewport.current;
    if (!box) return;
    const x = active ? active.x / width : (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth;
    const y = active ? active.y / height : (box.scrollTop + box.clientHeight / 2) / box.scrollHeight;
    setZoom(next);
    requestAnimationFrame(() => box.scrollTo({
      left: x * box.scrollWidth - box.clientWidth / 2,
      top: y * box.scrollHeight - box.clientHeight / 2,
    }));
  };

  const reset = () => {
    setSelected('');
    setHover('');
    resize(1);
  };

  return { viewport, zoom, resize, active, related, setHover, selected, setSelected, reset };
};

export default useLogic;
