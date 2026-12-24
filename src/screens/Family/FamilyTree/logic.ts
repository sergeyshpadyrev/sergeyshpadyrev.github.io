import { useRef, useState } from 'react';
import { edges, nodes, width, height } from './layout';

const normalize = (text: string) => text.toLowerCase().replaceAll('ё', 'е');

const useLogic = () => {
  const viewport = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [hover, setHover] = useState('');
  const [selected, setSelected] = useState('');
  const [query, setQuery] = useState('');
  const active = nodes.find(person => person.id === (hover || selected));
  const related = new Set(edges.flatMap(({ from, to }) =>
    from === active?.id ? [to] : to === active?.id ? [from] : []));
  const words = normalize(query.trim()).split(/\s+/);
  const matches = query.trim() ? nodes.filter(person => {
    const name = normalize(`${person.name} ${person.alias ?? ''}`);
    return words.every(word => name.includes(word));
  }) : [];

  const resize = (next: number, target = active) => {
    const box = viewport.current;
    if (!box) return;
    const x = target ? target.x / width : (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth;
    const y = target ? target.y / height : (box.scrollTop + box.clientHeight / 2) / box.scrollHeight;
    setZoom(next);
    requestAnimationFrame(() => box.scrollTo({
      left: x * box.scrollWidth - box.clientWidth / 2,
      top: y * box.scrollHeight - box.clientHeight / 2,
    }));
  };

  const find = (person: typeof nodes[number]) => {
    setSelected(person.id);
    setQuery('');
    resize(Math.max(zoom, width / (viewport.current?.clientWidth || width)), person);
    viewport.current?.scrollIntoView({ block: 'nearest' });
  };

  const reset = () => {
    setQuery('');
    setSelected('');
    setHover('');
    resize(1);
  };

  return { viewport, zoom, resize, active, related, setHover, selected, setSelected,
    query, setQuery, matches, find, reset };
};

export default useLogic;
