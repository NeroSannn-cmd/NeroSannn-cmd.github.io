// Plays a recorded run once, by itself, when the reader reaches it. "Play again" repeats it.
// With reduced motion, or without JavaScript, the finished run is shown.
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
const still = matchMedia('(prefers-reduced-motion: reduce)');

function player(board: HTMLElement) {
  const rows = [...board.querySelectorAll<HTMLElement>('.hit')];
  const clock = board.querySelector<HTMLElement>('.clock')!;
  const bar = board.querySelector<HTMLElement>('.bar i')!;
  const again = document.querySelector<HTMLButtonElement>(`[data-again="${board.parentElement!.id}"]`)!;
  const result = clock.textContent!;
  const seconds = Number(board.dataset.wait);

  function reset() {
    rows.forEach((r) => r.classList.remove('ran', 'fired'));
    board.classList.add('playing');
    clock.textContent = 'Ordinary commands first. No alerts';
    again.hidden = false;
    again.disabled = true;
  }

  async function play() {
    reset();
    const total = 2400 + Number(rows.at(-1)!.dataset.ms) * 10 + seconds * 55 + rows.length * 130;
    const progress = bar.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: total, fill: 'forwards' });
    await wait(1800);
    clock.textContent = 'The attack runs. Nothing yet';
    await wait(600);
    // Ten times slower than it happened, so that it can be followed.
    let at = 0;
    for (const row of rows) {
      const ms = Number(row.dataset.ms);
      await wait((ms - at) * 10);
      at = ms;
      row.classList.add('ran');
    }
    for (let s = 1; s < seconds; s++) {
      clock.textContent = `Splunk checks once a minute. ${s} s`;
      await wait(55);
    }
    for (const row of rows) {
      row.classList.add('fired');
      await wait(130);
    }
    clock.textContent = result;
    progress.cancel();
    board.classList.remove('playing');
    again.disabled = false;
  }

  reset();
  again.addEventListener('click', play);
  // Start once the board is well into view and has stayed there, so that jumping past it does not use it up.
  let timer = 0;
  const watch = new IntersectionObserver(([seen]) => {
    clearTimeout(timer);
    if (seen.isIntersecting) timer = window.setTimeout(() => {
      watch.disconnect();
      play();
    }, 350);
  }, { rootMargin: '-60px 0px -45% 0px' });
  watch.observe(board);
}

if (!still.matches) document.querySelectorAll<HTMLElement>('.board').forEach(player);

// Two runs, one at a time. Without JavaScript both are shown.
for (const tabs of document.querySelectorAll<HTMLElement>('.tabs')) {
  const buttons = [...tabs.querySelectorAll('button')];
  const show = (chosen: HTMLButtonElement) => {
    for (const b of buttons) {
      b.setAttribute('aria-pressed', String(b === chosen));
      document.getElementById(b.getAttribute('aria-controls')!)!.hidden = b !== chosen;
    }
  };
  const open = () => {
    const linked = buttons.find((b) => location.hash === `#${b.getAttribute('aria-controls')}`);
    if (!linked) return;
    show(linked);
    tabs.scrollIntoView();
  };
  tabs.hidden = false;
  for (const b of buttons) b.addEventListener('click', () => {
    show(b);
    history.replaceState(null, '', `#${b.getAttribute('aria-controls')}`); // so the chosen run can be shared as a link
  });
  show(buttons[0]);
  open();
  addEventListener('hashchange', open);
}
