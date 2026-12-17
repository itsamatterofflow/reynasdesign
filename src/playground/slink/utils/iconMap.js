// Copied from the Slink prototype. ?url makes Astro return a plain file path, as Vite does in the prototype.
// Figma icon name (global components → icons 3:484) → local SVG. Swap files here to change the set.
import infoFill from '../assets/icons/info-fill.svg?url';
import infoOutline from '../assets/icons/info-outline.svg?url';
import eyeOutline from '../assets/icons/eye-outline.svg?url';
import circleChevron from '../assets/icons/circle-chevron.svg?url';
import circleChevronLg from '../assets/icons/circle-chevron-lg.svg?url';
import circlePlay from '../assets/icons/circle-play.svg?url';
import circleCheck from '../assets/icons/circle-check.svg?url';
import circleBlank from '../assets/icons/circle-blank.svg?url';

export const iconMap = {
  'info fill': infoFill,
  'info outline': infoOutline,
  'eye outline': eyeOutline,
  'circle filled chevron': circleChevron,
  'circle filled chevron lg': circleChevronLg,
  'circle filled play': circlePlay,
  'circle check': circleCheck,
  'circle blank': circleBlank,
};
