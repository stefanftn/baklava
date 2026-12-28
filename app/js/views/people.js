// Family tree (#/loza, #/loza/<id> with that person chosen) and person cards (#/osoba/<id>).
import { renderTree, leaveTree } from './people-tree.js';
import { renderCard } from './people-card.js';
import { cameBack, canGoBack } from '../trail.js';

export const ready = true;

export function render(root, [id], { name, same } = {}) {
  leaveTree();
  if (name === 'osoba') renderCard(root, id, { back: () => { if (canGoBack()) history.back(); else location.hash = '#/loza'; }, focus: same });
  else renderTree(root, id, { cameBack: cameBack() });
}
export function leave() { leaveTree(); }
