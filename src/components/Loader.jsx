import './Loader.css';
import { LOGO_VIEWBOX, LOGO_BODY, LOGO_CHEVRON, LOGO_LEG } from '@/lib/logoPaths';
import { loaderScript } from '@/lib/loaderScript';

// Homepage loader: the logo's own strokes draw in as critical assets arrive.
// To go back to the old laptop intro, swap <Loader /> for <LegacyIntro /> in src/app/page.js.
//
// Each stroke is the exact logo path seen through a mask; a line along the stroke's
// centre is drawn inside that mask. data-from/data-to is the slice of overall
// progress (0 to 1) in which the stroke draws.
const stroke = (id, d, width, from, to) =>
  `<mask id="ld-${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="496" height="393">` +
  `<path class="ld-draw" data-from="${from}" data-to="${to}" pathLength="1" d="${d}" stroke-width="${width}"/></mask>`;

const markup = `
<div class="ld-stack">
  <svg class="ld-logo" viewBox="${LOGO_VIEWBOX}" aria-hidden="true" focusable="false">
    <defs>
      <clipPath id="ld-clip"><path d="M0 0H388L302 170V393H0Z"/></clipPath>
      ${stroke('frame', 'M309.5 153.4L274.4 82.6C268 69 261 64.2 250.4 64.2C239 64.2 232 70 227 79.5L118 302C111 316 113 325 117 331C122 340 130 343.6 139.5 343.6C150 343.6 159 338 164 327.3L203 248', 30, 0, 0.45)}
      ${stroke('chevron', 'M206 238L249.8 148L284 218', 44, 0.3, 0.6)}
      ${stroke('leg', 'M290 234L336 327C341 338 350 343.6 360.5 343.6C374 343.6 385.6 334 385.6 319C385.6 312 383.6 307 381 302L326 189', 34, 0.45, 0.8)}
      ${stroke('swoosh', 'M116 312C122 298 132 281 150 268C185 245 215 250 247 242C278 235 298 214 313 186L391 33', 38, 0.6, 1)}
    </defs>
    <path class="ld-ghost" fill-rule="evenodd" d="${LOGO_BODY}${LOGO_CHEVRON}${LOGO_LEG}"/>
    <g class="ld-ink">
      <g clip-path="url(#ld-clip)"><path mask="url(#ld-frame)" fill-rule="evenodd" d="${LOGO_BODY}"/></g>
      <path mask="url(#ld-swoosh)" fill-rule="evenodd" d="${LOGO_BODY}"/>
      <path mask="url(#ld-chevron)" d="${LOGO_CHEVRON}"/>
      <path mask="url(#ld-leg)" d="${LOGO_LEG}"/>
    </g>
  </svg>
  <div class="ld-count" aria-hidden="true"><span class="ld-num">0</span><span class="ld-unit">%</span></div>
</div>
<script>${loaderScript}</script>`;

// The markup is one HTML string so the script runs while the page is still being
// parsed (before React loads), and React leaves its DOM changes alone on hydration.
// It starts `hidden`: without JS or CSS the homepage simply shows.
export default function Loader() {
  return (
    <div
      id="loader"
      className="loader"
      role="progressbar"
      aria-label="Loading Avryx"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      hidden
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
