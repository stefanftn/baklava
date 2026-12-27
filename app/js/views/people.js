// Family tree (#/loza, #/loza/<id> with that person chosen) and person cards (#/osoba/<id>).
import { renderTree, leaveTree } from './people-tree.js';
import { renderCard } from './people-card.js';

export const ready = true;

// How many steps inside the site lead to this entry. Kept in history.state, so that "back" on a card returns to where
// the person came from, and never leaves the site when a card was opened directly.
let depth = history.state?.depth ?? 0;
const stamp = () => {
  const known = history.state?.depth;
  const back = known !== undefined && known < depth;
  depth = known ?? depth + 1;
  if (known === undefined) history.replaceState({ ...history.state, depth }, '');
  return back;
};
if (history.state?.depth === undefined) history.replaceState({ ...history.state, depth }, '');
let cameBack = false;
addEventListener('hashchange', () => { cameBack = stamp(); }, true);

export function render(root, [id], { name, same } = {}) {
  leaveTree();
  if (name === 'osoba') renderCard(root, id, { back: () => { if (depth > 0) history.back(); else location.hash = '#/loza'; }, focus: same });
  else renderTree(root, id, { cameBack });
}
export function leave() { leaveTree(); }
