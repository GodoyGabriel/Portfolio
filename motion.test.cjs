const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function setup({ reduced = false, observer = true } = {}) {
  const calls = [];
  const elements = Array.from({ length: 3 }, () => ({ animate(frames, options) { const animation = { cancel() { calls.push('cancel'); }, onfinish: null }; calls.push({ frames, options }); return animation; } }));
  const media = { matches: reduced, addEventListener(_, fn) { this.change = fn; } };
  let instance;
  class IO { constructor(callback) { this.callback = callback; instance = this; } observe(el) { calls.push(['observe', el]); } unobserve(el) { calls.push(['unobserve', el]); } disconnect() { calls.push('disconnect'); } }
  const context = { document: { querySelectorAll: () => elements }, matchMedia: () => media, IntersectionObserver: observer ? IO : undefined };
  vm.runInNewContext(fs.readFileSync('portfolio/motion.js', 'utf8'), context);
  return { calls, elements, media, get instance() { return instance; } };
}

test('reveals on entry once and cancels on preference change', () => {
  const s = setup();
  assert.equal(s.calls.filter(x => Array.isArray(x) && x[0] === 'observe').length, 3);
  s.instance.callback([{ target: s.elements[0], isIntersecting: true }]);
  assert.equal(s.calls.filter(x => x.frames).length, 1);
  assert.equal(s.calls.filter(x => Array.isArray(x) && x[0] === 'unobserve').length, 1);
  s.media.matches = true; s.media.change();
  assert.ok(s.calls.includes('cancel')); assert.ok(s.calls.includes('disconnect'));
});

test('scroll motion never hides visible text or delays its movement', () => {
  const s = setup();
  s.instance.callback([{ target: s.elements[1], isIntersecting: true }]);
  const animation = s.calls.find(x => x.frames);
  assert.ok(animation.frames.every(frame => !Object.hasOwn(frame, 'opacity')));
  assert.equal(animation.options.delay, 0);
});

test('reduced motion and missing observer leave content untouched', () => {
  assert.equal(setup({ reduced: true }).calls.length, 0);
  assert.equal(setup({ observer: false }).calls.length, 0);
});
