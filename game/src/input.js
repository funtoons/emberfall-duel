// Keyboard play: 1-6 pick a hand card, Q-T play to a lane, Space ends.
export function bindKeys(handlers) {
  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const key = event.key.toLowerCase();
    if (key >= '1' && key <= '6') handlers.pickIndex(Number(key) - 1);
    else if ('qwert'.includes(key)) handlers.playLane('qwert'.indexOf(key));
    else if (key === ' ') { event.preventDefault(); handlers.endTurn(); }
    else if (key === 'escape') handlers.deselect();
  });
}
