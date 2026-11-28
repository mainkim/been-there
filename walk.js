const journeyTerrains = [
    {
      track: "M37 160C107 161 148 139 214 146S290 162 354 148 438 137 494 145 557 130 604 138",
      skyline: '<path d="M18 128c42-14 61-40 98-42 33-2 51 27 92 27m165-12c26-3 49-29 74-20s42 26 70 19 42-18 94-11M98 57c12-7 21-7 31-2m344 1c16-7 26-6 40 2"/><path d="M486 127V104m-11 12 11-20 12 20m27 7V98m-10 12 10-20 11 20"/>'
    },
    {
      track: "M37 156C102 160 161 150 218 152S313 137 379 140 441 154 497 149 550 133 604 137",
      skyline: '<path d="M56 131v-27h24V87h15v17h22v20m40 4V70h31v25h18v28m231-6V82h21V62h25v60m24 0v-19h19V86h31v40"/><path d="M168 88h7m-7 12h7m284-14h7m-7 12h7m60 0h8m-8 12h8M272 78c14-5 25-5 43 0"/>'
    },
    {
      track: "M37 160C105 164 140 153 211 154S300 170 365 153 450 135 501 141 554 139 604 133",
      skyline: '<path d="m20 129 127-44 58 20 83-37 97 43 60-27 64 25 109-50M161 74l25-7 26 7m148 7 24-10 26 10"/><path d="M99 130v-26m-11 14 11-21 12 21m433-5V89m-12 16 12-24 13 24M262 118c11-10 24-11 36-4"/>'
    }
  ];

export function journeyDrawing(index) {
    const { track, skyline } = journeyTerrains[index];
    return `<svg class="journey-drawing" viewBox="0 37 640 139" aria-hidden="true" focusable="false">
      <g class="journey-landscape" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${skyline}</g>
      <path class="journey-horizon" d="${track}" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <path class="journey-progress" d="${track}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
      <g class="journey-walker" transform="translate(16 90)" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="22" cy="13" r="8"/>
        <path d="M21 22c-3 6-4 16-1 26"/>
        <path class="journey-walker-arm" d="m20 27 9 10 7-3"/>
        <path class="journey-walker-arm" d="m20 27-9 11-5-1"/>
        <path class="journey-walker-leg" d="m20 47 8 12 9 10h5"/>
        <path class="journey-walker-leg" d="m20 47-6 12-7 10H3"/>
      </g>
    </svg>`;
  }

function drawJourney(route, progress) {
    const track = route.querySelector(".journey-progress");
    const walker = route.querySelector(".journey-walker");
    const position = track.getPointAtLength(track.getTotalLength() * progress);
    const step = Math.sin(progress * Math.PI * 16);
    const stride = 13 * step;
    const lift = 4 * Math.cos(progress * Math.PI * 16);
    const frontFoot = 20 + stride;
    const rearFoot = 20 - stride;
    const [frontLeg, rearLeg] = walker.querySelectorAll(".journey-walker-leg");
    const [frontArm, rearArm] = walker.querySelectorAll(".journey-walker-arm");
    const frontLegHeight = 69 - Math.max(0, lift);
    const rearLegHeight = 69 + Math.min(0, lift);

    route.style.setProperty("--route-progress", progress);
    track.setAttribute("stroke-dashoffset", 1 - progress);
    walker.setAttribute("transform", `translate(${position.x - 21} ${position.y - 69})`);
    frontLeg.setAttribute("d", `M20 47 ${23 + stride * .5} 58 ${frontFoot} ${frontLegHeight} h5`);
    rearLeg.setAttribute("d", `M20 47 ${16 - stride * .5} 58 ${rearFoot} ${rearLegHeight} h5`);
    frontArm.setAttribute("d", `M20 27 ${23 - stride * .38} 37 ${24 - stride * .62} 34`);
    rearArm.setAttribute("d", `M20 27 ${17 + stride * .38} 37 ${17 + stride * .62} 35`);
  }
let frame = 0;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function paintWalk() {
  frame = 0;
  for (const chapter of document.querySelectorAll('.walk-chapter')) {
    const box = chapter.getBoundingClientRect();
    if (box.bottom < 0 || box.top > innerHeight) continue;
    const progress = reduced.matches ? .33 : Math.max(.06, Math.min(.94, .28 - box.top / innerHeight * .68));
    if (chapter.querySelector('.journey-progress')) drawJourney(chapter, progress);
    chapter.style.setProperty('--travel', (progress * 56) + '%');
  }
}
export function refreshWalk() {
  if (!frame) frame = requestAnimationFrame(paintWalk);
}
window.addEventListener('scroll', refreshWalk, {passive:true});
window.addEventListener('resize', refreshWalk);
reduced.addEventListener('change', refreshWalk);
