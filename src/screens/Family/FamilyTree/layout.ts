import data from '../../../../public/family/family.json';
import type { Person } from './types';

// Each generation starts at a column offset. Gaps keep branches apart.
const rows = [
  [6, 91, 0, 95],
  [4, 98, 96, 90, 94, 97],
  [4.5, 99, 0, 29, 92],
  [6, 93, 28, 70],
  [3, 71, 72, 73, 74, 27, 68],
  [1, 75, 76, 77, 78, 63, 69, 26, 62, 0, 64],
  [1, 79, 0, 80, 51, 25, 50, 0, 54, 0, 65],
  [0, 59, 60, 61, 52, 24, 49, 55, 56, 57, 58, 66, 67, 40, 41, 42],
  [3, 53, 47, 48, 21, 19, 20, 0, 0, 39, 0, 33, 34],
  [6, 17, 18, 30, 0, 35, 0, 31, 32],
  [3, 44, 43, 45, 10, 11, 22, 23, 36, 37, 38],
  [5, 16, 15, 8, 9, 46],
  [3, 89, 85, 81, 82, 12, 6, 7],
  [3, 86, 87, 83, 84, 13, 14, 4, 3, 5],
  [3, 88, 0, 0, 0, 0, 0, 1, 0, 2],
];

const people = new Map<string, Person>(data.map(person => [person.id, person]));
const column = 228;
const row = 148;
export const width = 15 * column;
export const height = rows.length * row;
export const nodes = rows.flatMap(([start, ...ids], level) => ids.flatMap((id, index) => {
  if (!id) return [];
  const person = people.get(`n${id}`);
  if (!person) throw new Error(`Missing family member n${id}`);
  return [{ ...person, x: (start + index + .5) * column, y: (level + .5) * row }];
}));

const byId = new Map(nodes.map(node => [node.id, node]));
if (byId.size !== people.size || nodes.length !== people.size) {
  throw new Error('Each family member needs exactly one position in the tree');
}

export const edges = nodes.flatMap(child =>
  [child.father, child.mother, child.grandfather].flatMap(id => {
    if (!id) return [];
    const parent = byId.get(id)!;
    const mid = (parent.y + child.y) / 2;
    return [{ from: id, to: child.id, skipped: id === child.grandfather,
      path: `M${parent.x} ${parent.y + 50} C${parent.x} ${mid + 8} ${child.x} ${mid - 8} ${child.x} ${child.y - 50}` }];
  })
);
