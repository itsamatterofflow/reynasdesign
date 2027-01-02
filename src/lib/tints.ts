import { contrast, rgb } from './contrast';

// Vision's blue scale: 0 is white, 100 is the pure color, 200 is near black. Used by PairTester.
const pure = '#05A6FF';
export const steps = [0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 190, 200];

export function tint(step: number) {
  const end = rgb(step > 100 ? '#0F1012' : '#FFFFFF');
  const amount = step > 100 ? (200 - step) / 100 : step / 100;
  return '#' + rgb(pure).map((v, i) => Math.round(v * amount + end[i] * (1 - amount)).toString(16).padStart(2, '0')).join('');
}

export const readable = (background: string) => (contrast(background, '#111111') >= 4.5 ? '#111111' : '#ffffff');
export const label = (step: number) => `blue ${String(step).padStart(3, '0')}`;

// What the tester says about a background and a text color
export function checkPair(background: number, text: number) {
  const [bg, color] = [tint(background), tint(text)];
  const ratio = contrast(bg, color);
  const hidden = ratio < 1.6;
  return {
    background: bg,
    color: hidden ? readable(bg) : color,
    result: ratio >= 4.5 ? 'passes' : 'fails',
    line: `${label(text)} text on ${label(background)}. Contrast ${ratio.toFixed(1)} to 1.${hidden ? ' So close that you couldn’t read it, so this line is shown in black or white.' : ''}`,
  };
}
