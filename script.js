// The record only turns when the visitor also has a way to stop it.
const record = document.querySelector('.tilt');
const button = document.querySelector('.deck button');

button.hidden = false;
record.classList.add('spin');
button.addEventListener('click', () => {
  button.textContent = record.classList.toggle('spin') ? 'Stop the record' : 'Play the record';
});

// The guide is plain text on the page until this turns it into a book.
const reader = document.querySelector('.reader');
const book = reader.querySelector('.book');
const leaves = [...book.children];
const [back, next] = reader.querySelectorAll('.turn button');
const wide = matchMedia('(min-width: 56rem)');
const still = matchMedia('(prefers-reduced-motion: reduce)');
let page = 0;
let turning = [];

// On wide screens the cover is alone, then odd leaves are on the left and even leaves on the right.
const first = n => (wide.matches && n && n % 2 === 0 ? n - 1 : n);
const open = n => (wide.matches && n ? [n, n + 1] : [n]);

function show() {
  page = first(page);
  const seen = open(page);
  leaves.forEach((leaf, i) => {
    leaf.hidden = !seen.includes(i);
    leaf.classList.remove('over');
  });
  book.classList.toggle('closed', page === 0);
  back.disabled = page === 0;
  next.disabled = seen.at(-1) === leaves.length - 1;
  const total = wide.matches ? (leaves.length - 1) / 2 : leaves.length - 1;
  reader.querySelector('[role=status]').textContent =
    page ? `${wide.matches ? (page + 1) / 2 : page} of ${total}` : 'Closed';
}

function turn(to) {
  to = first(to);
  if (to === page || to < 0 || to >= leaves.length) return;
  turning.forEach(a => a.cancel());
  const old = open(page);
  const forward = to > page;
  page = to;
  show();
  const now = open(page);
  now.forEach(i => { leaves[i].scrollTop = 0; });
  if (still.matches) return;

  old.forEach(i => { leaves[i].hidden = false; });
  const move = (i, from, end, options) => {
    leaves[i].classList.add('over');
    return leaves[i].animate(
      { transform: [`rotateY(${from}deg)`, `rotateY(${end}deg)`] },
      { duration: 260, fill: 'both', ...options });
  };
  if (wide.matches) {
    // One sheet of paper: its front lifts to the middle, then its back comes down.
    turning = forward
      ? [move(old.at(-1), 0, -90, { easing: 'ease-in' }), move(now[0], 90, 0, { delay: 260, easing: 'ease-out' })]
      : [move(old[0], 0, 90, { easing: 'ease-in' }), move(now.at(-1), -90, 0, { delay: 260, easing: 'ease-out' })];
  } else {
    turning = [forward
      ? move(old[0], 0, -90, { duration: 400, easing: 'ease-in-out' })
      : move(now[0], -90, 0, { duration: 400, easing: 'ease-in-out' })];
  }
  const mine = turning;
  Promise.all(mine.map(a => a.finished)).then(() => {
    show();
    mine.forEach(a => a.cancel());
  }, () => {}); // cancelled by a newer turn
}

const step = way => {
  turn(way > 0 ? open(page).at(-1) + 1 : page - 1);
  // A hidden page or a disabled button cannot keep the keyboard focus.
  if (page === 0) leaves[0].querySelector('button').focus({ preventScroll: true });
  else if (next.disabled) back.focus({ preventScroll: true });
  else if (!reader.querySelector('.turn').contains(document.activeElement)) leaves[page].focus({ preventScroll: true });
};

back.addEventListener('click', () => step(-1));
next.addEventListener('click', () => step(1));
leaves[0].querySelector('button').addEventListener('click', () => step(1));
reader.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if (e.key === 'ArrowRight' && !next.disabled) step(1);
  if (e.key === 'ArrowLeft' && !back.disabled) step(-1);
});
reader.querySelector('.contents').addEventListener('click', e => {
  const link = e.target.closest('a');
  if (!link) return;
  e.preventDefault();
  const leaf = document.querySelector(link.hash);
  turn(leaves.indexOf(leaf));
  leaf.focus({ preventScroll: true });
});

let touch;
book.addEventListener('touchstart', e => { touch = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
book.addEventListener('touchend', e => {
  if (!touch) return;
  const x = e.changedTouches[0].clientX - touch.clientX;
  const y = e.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(x) < 50 || Math.abs(x) < 2 * Math.abs(y)) return;
  if (x < 0 && !next.disabled) step(1);
  if (x > 0 && !back.disabled) step(-1);
}, { passive: true });

wide.addEventListener('change', () => {
  turning.forEach(a => a.cancel());
  show();
});
leaves.slice(1).forEach(leaf => { leaf.tabIndex = 0; }); // long pages scroll with the keyboard
reader.classList.add('on');
reader.querySelector('.turn').hidden = false;
show();
