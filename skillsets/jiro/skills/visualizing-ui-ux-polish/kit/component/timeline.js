// The storyboard as data: one entry per beat, in order. Times inside a beat
// are seconds from the beat's start. `steps` patch the card's flags; the
// engine morphs between the states before and after each patch.
import { AFTER } from './states.js';

const step = (patch, at, dur) => ({ at, dur, patch });
const box = (key, extra = {}) => ({ type: 'box', key, ...extra });
const strike = (key, extra = {}) => ({ type: 'strike', key, ...extra });

const ROWS = ['digest', 'mentions', 'news', 'direct'];

const SHORT = [
  {
    id: 's-grouping', dur: 2.4,
    marks: ROWS.map((id) => box(id, { pad: 4 })),
    steps: [step({ layout: 'group' }, 0.75, 0.85)],
  },
  {
    id: 's-type', dur: 2.2,
    marks: [box('title'), box('email.title'), box('push.title')],
    steps: [step({ heads: 'new' }, 0.8, 0.7)],
  },
  {
    id: 's-copy', dur: 2.5,
    marks: [strike('intro'), ...ROWS.map((id) => strike(`${id}.desc`))],
    steps: [step({ copy: 'new' }, 0.95, 0.8)],
  },
  {
    id: 's-switches', dur: 2.9, cam: { key: 'digest', zoom: 1.45 },
    marks: [
      box('digest.badge', { of: 0 }), box('digest.btn', { of: 0 }),
      { type: 'callout', key: 'digest.switch', note: 'state', of: 1, at: 1.55 },
    ],
    steps: [step({ control: 'switch' }, 0.75, 0.7)],
  },
  {
    id: 's-rows', dur: 2.4, cam: { key: 'news', zoom: 1.45 },
    steps: [step({ news: true }, 0.85, 0.3), step({ news: false }, 1.8, 0.3)],
    pointer: {
      kind: 'cursor',
      points: [{ at: 0.2, key: 'news', dx: 60, dy: 60 }, { at: 0.72, key: 'news.name' }, { at: 1.5, key: 'news.desc', dx: 40 }],
      taps: [0.82, 1.77],
    },
  },
  {
    id: 's-count', dur: 2.1, cam: { key: 'mentions.count', zoom: 2.2 },
    marks: [box('mentions.count')],
    steps: [step({ count: 'capped' }, 0.85, 0.55)],
  },
  {
    id: 's-keyboard', dur: 2.4, steps: [],
    keycap: { text: 'tab', presses: [0.35, 0.85, 1.35, 1.85] },
    rings: [
      { at: 0.35, until: 0.85, key: 'digest.switch' },
      { at: 0.85, until: 1.35, key: 'mentions.switch' },
      { at: 1.35, until: 1.85, key: 'news.switch' },
      { at: 1.85, until: 2.3, key: 'direct.switch' },
    ],
  },
];

const SHORT_PAYOFF = [{ id: 'payoff-dark', copy: 'dark', dur: 1.8, steps: [step({ ...AFTER, theme: 'dark' }, 0.15, 0.8)] }];

export const CUTS = {
  short: { intro: 0.6, tempo: 1, beats: SHORT, payoff: SHORT_PAYOFF },
};
