// Makes a control respond on mouse-down instead of waiting for the full click
// (about 100 ms sooner). Touch and keyboard still use the normal click, so
// starting a scroll on top of a button never triggers it by accident.
export function press(fn) {
  return {
    onPointerDown: (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      e.currentTarget.dataset.pressed = '1';
      fn(e);
    },
    onClick: (e) => {
      if (e.currentTarget.dataset.pressed) { delete e.currentTarget.dataset.pressed; return; }
      fn(e);
    },
  };
}
