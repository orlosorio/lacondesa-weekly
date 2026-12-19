import { useId } from "react";
import { areas, type Area } from "@/lib/guide/places";

// A fan-shaped window grille, also used on the tab icon.
export function Fan() {
  return (
    <svg aria-hidden className="fan" viewBox="5 8 54 46" fill="currentColor">
      <path d="m32 9 6 5-6 31-6-31zm-9 7 6 29-15-22zm18 0 9 7-15 22zM11 26l15 19-20-11zm42 0 5 8-20 11zM9 39l14 8H11zm46 0-2 8H41zM19 50h26v3H19z" />
    </svg>
  );
}

// Two inks and the paper showing through. Each vignette is drawn on the same grid.
const paper = "var(--scene-paper)";
const sun = "var(--scene-sun)";
const ink = "currentColor";

function Palm({
  x,
  y,
  scale = 1,
  flip = false,
}: {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      fill={ink}
      stroke="none"
    >
      <path d="M0 0Q-1 30 6 64h-6Q-4 25-2 0z" />
      <path d="M-1 0C-9-13-17-10-27 0c8-4 9-2 13-4l-1 2 7-1-2 2zm0 0C-4-14-12-20-20-18c4 1 6 4 7 6l1-2 2 6 1-2zm0 1C-2-9 2-18 12-20L5-10l-1-2-1 7-1-1zM0 0c9-14 21-9 26 3l-9-5 1 3-6-4 1 3-6-3zM0 0c13-2 18 7 16 20l-5-9v3l-3-7v3L4 5 4 8zM-1 0c-13-3-21 5-21 18l7-9v3l4-7v3l4-5v3zm0 0C-11 3-9 14-5 21L-3 9l-2 2z" />
      <path
        d="M-1 6 1 5m-2 7 2-1m-2 7 2-1m-2 7 3-1m-3 8 4-1m-4 8 4-1m-4 8 4-1m-3 8 4-1m-3 8 4-1"
        stroke={paper}
        strokeWidth="1"
      />
    </g>
  );
}
function Horizon() {
  return (
    <g strokeWidth="1.6">
      <path d="M12 91h136m-129 4h122m-98 4h74" />
      <path
        d="M15 88q-7-5-6-11l8 4q-3-9 0-13l5 11q1-10 7-13l-3 13q7-8 11-7-1 6-8 12l12-3-7 7zm116 0q-7-5-9-12l10 4-1-14q6 5 7 14 5-12 12-12l-8 14 11-5-8 11z"
        stroke="none"
        fill={ink}
      />
    </g>
  );
}

function Clock() {
  return (
    <>
      <circle cx="106" cy="31" r="15" fill={sun} stroke="none" />
      <Palm x={35} y={27} />
      <Palm x={128} y={46} scale={0.7} flip />
      <Horizon />
      <path fill={paper} d="M62 81V59l5-4V14h-2V9h6V5h18v4h6v5h-2v41l5 4v22z" />
      <path d="M67 14h26M71 9h18M67 36h26M71 39v30m18-30v30m-14-30v30m10-30v30M62 62h5v12m26-12v12h5" />
      <circle cx="80" cy="25" r="8.6" fill={paper} />
      <path d="m75 22 5 3 3-5m-3 22-3 5 3 5 3-5zm0 12-3 5 3 5 3-5z" />
      <path
        d="M44 80q5-39 29-10M53 80q5-23 20-10m43 10q-5-39-29-10m20 10q-5-23-20-10"
        strokeWidth="1.7"
      />
      <path d="M36 81h88l-6 7H42zM71 81l3-11h12l3 11z" fill={ink} />
      <path d="M45 84h70" stroke={paper} strokeWidth="1.2" />
    </>
  );
}

function Balconies() {
  return (
    <>
      <circle cx="40" cy="31" r="18" fill={sun} stroke="none" />
      <Palm x={132} y={28} flip />
      <path fill={paper} d="M46 91V28h14V17h17V9h32v12h5v70z" />
      <path
        d="M53 29V18h5m22-4h25M64 18h12M57 30v60m5-60v60m5-60v60M48 31h4v54"
        strokeWidth="1.6"
      />
      {[0, 19, 38].map((offset) => (
        <g key={offset} transform={`translate(0 ${offset})`}>
          <path d="M71 22h35q15 0 15 7H71z" fill={paper} />
          <path d="M71 26h48M78 30h37v10H78z" fill={ink} />
          <path
            d="M84 30v10m7-10v10m8-10v10m7-10v10m5-10v10"
            stroke={paper}
            strokeWidth="1.8"
          />
          <path d="M71 31v8M47 35h5" />
        </g>
      ))}
      <path
        d="M71 90V79h45v11zm5-7h12v7H76zm18 0h15v7H94z"
        fill={ink}
        fillRule="evenodd"
      />
      <Palm x={32} y={49} scale={0.66} />
      <Horizon />
    </>
  );
}

function Mansion() {
  return (
    <>
      <circle cx="107" cy="24" r="15" fill={sun} stroke="none" />
      <Palm x={31} y={31} />
      <Palm x={137} y={52} scale={0.6} flip />
      <path
        fill={paper}
        d="M39 91V45h-3l7-13h17l4-8h5q11-23 22 0h5l4 8h17l7 13h-3v46z"
      />
      <path d="M36 45h88M39 49h82M60 45V33l5-6h30l5 6v12M39 68h82M39 72h82M60 45v46m40-46v46M65 45v46m30-46v46" />
      <circle cx="80" cy="21" r="3" fill={ink} />
      <path
        d="M80 12V6M69 39l11-8 11 8zm3 52V79a8 8 0 0 1 16 0v12z"
        fill={ink}
      />
      {[45, 70, 82, 106].map((x) => (
        <path key={x} d={`M${x} 65v-8a4 4 0 0 1 8 0v8z`} fill={ink} />
      ))}
      <path
        d="M45 91V79a4 4 0 0 1 8 0v12zm62 0V79a4 4 0 0 1 8 0v12zM69 63h22v5H69z"
        fill={ink}
      />
      <path d="M80 76v15m-6-25h12" stroke={paper} strokeWidth="1.2" />
      <Horizon />
    </>
  );
}

function Angel() {
  return (
    <>
      <circle cx="75" cy="30" r="20" fill={sun} stroke="none" />
      <path
        d="M24 89V63h11V44h12v45M110 90V48h9v-8h8v50m-24 0V60h7m16-5h9v34M37 50h7m-7 6h7m-7 6h7m-7 6h7m69-14v25m5-29v29m5-33v33"
        strokeWidth="1.5"
      />
      <path
        d="M82 34q1-7-4-12L66 12l2-2 11 7-1-6q4-4 7 0l-1 5q7-10 17-11l-5 6-6 3 7-2q-3 6-10 8l-1 7 5 7z"
        fill={ink}
      />
      <circle cx="66" cy="8" r="4" />
      <path
        fill={paper}
        d="M70 36h24v5h-5l1 34h5v6h6v5h6v5H57v-5h6v-5h6v-6h5l1-34h-5z"
      />
      <path d="M74 41h16m-15 4h14m-10 1v28m6-28v28M73 71h18m-19 4h20M68 81h28m-33 5h38" />
      <Palm x={46} y={54} scale={0.58} flip />
      <Palm x={127} y={60} scale={0.48} />
      <Horizon />
    </>
  );
}

function Market() {
  return (
    <>
      <circle cx="48" cy="25" r="17" fill={sun} stroke="none" />
      <path
        d="M24 90V41l12-17h88l12 17v49m-106 0V48m100 42V48M37 24v-5h86v5"
        fill={paper}
      />
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          fill={i % 2 === 0 ? ink : paper}
          d={`M${36 + i * 9.8} 24h9.8L${24 + (i + 1) * 12.45} 41a6.23 6.23 0 0 1-12.46 0z`}
          strokeWidth="1.5"
        />
      ))}
      <path
        d="M39 74q0-13 11-13 12 0 12 13m-10-15-12-6 9 1 3-5 1 6 10-3-9 8m41 14q0-12 8-12 0-10 8-10 8 0 8 10 7 3 7 12M61 74q0-11 10-11 0-11 10-11 11 0 11 11m-10 0q9-5 9 11"
        fill={ink}
      />
      <path
        d="M75 59q6-6 11 0m21 0q4-4 8 0m-15 11q4-5 8 0m-43 0q4-5 8 0m-29 0q4-5 8 0"
        stroke={paper}
      />
      <path d="M33 74h94v17H33zm0 5h94m-93 6h93M65 74v17m31-17v17" />
      <Horizon />
    </>
  );
}

function Gramophone() {
  return (
    <>
      <circle cx="103" cy="31" r="18" fill={sun} stroke="none" />
      <path
        d="M79 26q12 12 26 13 24 0 17 29l-5 6h-7l5-14q1-8-10-8-30 0-47-4z"
        fill={paper}
      />
      <path d="M84 38q9 7 22 7t13 13M100 41v10M94 40v10" />
      <ellipse
        cx="67"
        cy="31"
        rx="33"
        ry="22"
        transform="rotate(-31 67 31)"
        fill={paper}
      />
      <ellipse
        cx="67"
        cy="31"
        rx="28"
        ry="17.5"
        transform="rotate(-31 67 31)"
        fill={ink}
      />
      <path
        d="M46 43q12-11 30-11M51 34q8-4 25-2M62 23l14 9m1-15-1 15m7-13-6 13m-20 12 19-12m-7 9 8-9"
        stroke={paper}
        strokeWidth="1.3"
      />
      <path
        d="M38 68h78v5H38zm4 5h70v17H42zm13-9q22-6 43 0v4H55z"
        fill={paper}
      />
      <path d="M47 77h60v9H47z" fill={ink} />
      <circle cx="77" cy="81.5" r="3" fill={paper} />
      <path d="M113 82h9l4-7h6M55 91v4m45-4v4" />
      <Horizon />
    </>
  );
}

const scenes = {
  hipodromo: Clock,
  condesa: Balconies,
  "roma-norte": Mansion,
  "roma-sur": Market,
  reforma: Angel,
  juarez: Gramophone,
};

export function Landmark({ area }: { area: Area }) {
  const Scene = scenes[area];
  return (
    <svg
      aria-hidden
      className="landmark"
      viewBox="0 0 160 105"
      fill="none"
      stroke={ink}
      strokeWidth="2.4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <Scene />
    </svg>
  );
}

export function DistrictSeal({ area }: { area: Area }) {
  const arc = useId();
  const Scene = scenes[area];
  return (
    <svg className="district-seal" aria-hidden viewBox="0 0 200 200">
      <defs>
        <path id={arc} d="M23 100a77 77 0 0 1 154 0" />
      </defs>
      <circle cx="100" cy="100" r="99" fill={paper} />
      <g fill="none" stroke={ink}>
        <circle cx="100" cy="100" r="92" strokeWidth="2.4" />
        <circle cx="100" cy="100" r="87" strokeWidth=".9" />
        <path
          d="M29 85a73 73 0 0 1 12-28m130 28a73 73 0 0 0-12-28M37 140q8 14 25 24m101-24q-8 14-25 24"
          strokeWidth="2"
        />
      </g>
      <g fill={ink} textAnchor="middle">
        <text dy="9" fontSize="18" letterSpacing="2.4">
          <textPath href={"#" + arc} startOffset="50%">
            {areas[area].name.toUpperCase()}
          </textPath>
        </text>
        <text x="102" y="172" fontSize="15" letterSpacing="4">
          CDMX
        </text>
      </g>
      <g
        transform="translate(28 53) scale(.9)"
        fill="none"
        stroke={ink}
        strokeWidth="2.7"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <Scene />
      </g>
      <path
        fill={sun}
        d="m24 101 2 6 5 2-5 2-2 6-2-6-5-2 5-2zm152 0 2 6 5 2-5 2-2 6-2-6-5-2 5-2z"
      />
    </svg>
  );
}
