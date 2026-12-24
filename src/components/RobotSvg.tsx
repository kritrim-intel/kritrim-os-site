import type { RefObject } from 'react';

// The assembly robot. Each <g className="part"> is animated by useAssembly from its data-* attributes.
export function RobotSvg({ svgRef }: { svgRef: RefObject<SVGSVGElement | null> }) {
  return (
    <svg className="robot-svg" id="robot-svg" ref={svgRef} viewBox="0 0 500 600" role="img" aria-label="A friendly geometric robot assembled from separate components">
      <defs>
        <linearGradient id="robotMetal" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#b5a2d2" />
          <stop offset="1" stopColor="#53436f" />
        </linearGradient>
        <linearGradient id="robotGold" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#f1d78d" />
          <stop offset="1" stopColor="#ae8346" />
        </linearGradient>
      </defs>
      <g className="part" data-x="-20" data-y="-160" data-r="-28" data-start=".84" data-span=".16">
        <path d="M250 72V111" stroke="#d7b86f" strokeWidth={8} strokeLinecap="round" />
        <circle cx="250" cy="58" r="16" fill="#a981e9" stroke="#e1c47b" strokeWidth={3} />
        <path d="M250 42V32" stroke="#d7b86f" strokeWidth={3} />
        <circle cx="250" cy="28" r="4" fill="#e9d39b" />
      </g>
      <g className="part" data-x="0" data-y="-155" data-r="-15" data-start=".02" data-span=".22">
        <rect x="157" y="116" width="186" height="143" rx="42" fill="url(#robotMetal)" stroke="#d4b674" strokeWidth={3} />
        <path d="M184 128h132" stroke="#e7d6f7" strokeOpacity={0.35} strokeWidth={3} strokeLinecap="round" />
        <rect x="174" y="143" width="152" height="92" rx="27" className="visor" />
        <path d="M190 247h120" stroke="#d2b16c" strokeWidth={5} strokeLinecap="round" />
      </g>
      <g className="part" data-x="0" data-y="-85" data-r="0" data-start=".12" data-span=".18">
        <rect x="202" y="168" width="96" height="48" rx="19" fill="#1a1624" stroke="#795cb1" strokeWidth={1.5} />
        <ellipse cx="224" cy="191" rx="8" ry="11" className="eye" />
        <ellipse cx="276" cy="191" rx="8" ry="11" className="eye" />
        <path d="M236 211q14 10 28 0" className="robot-glow" strokeLinecap="round" />
      </g>
      <g className="part" data-x="-130" data-y="-30" data-r="-42" data-start=".2" data-span=".18">
        <rect x="123" y="159" width="42" height="68" rx="14" className="metal-light" />
        <circle cx="144" cy="193" r="8" className="joint" />
        <path d="M132 177h24" stroke="#72578f" strokeWidth={3} />
      </g>
      <g className="part" data-x="135" data-y="-30" data-r="42" data-start=".2" data-span=".18">
        <rect x="335" y="159" width="42" height="68" rx="14" className="metal-light" />
        <circle cx="356" cy="193" r="8" className="joint" />
        <path d="M343 177h24" stroke="#72578f" strokeWidth={3} />
      </g>
      <g className="part" data-x="0" data-y="190" data-r="10" data-start=".32" data-span=".2">
        <path d="M184 279q0-17 18-17h96q18 0 18 17v139q0 20-20 20h-92q-20 0-20-20V279Z" fill="url(#robotMetal)" stroke="#d4b674" strokeWidth={3} />
        <path d="M204 292h92" stroke="#eee0ff" strokeOpacity={0.4} strokeWidth={3} strokeLinecap="round" />
        <rect x="209" y="315" width="82" height="69" rx="15" className="dark-metal" />
        <path d="M250 329 269 350 250 371 231 350Z" fill="url(#robotGold)" />
        <circle cx="250" cy="350" r="7" fill="#fff0c2" />
        <path d="M205 400h90" stroke="#d2b16c" strokeWidth={4} strokeLinecap="round" />
      </g>
      <g className="part" data-x="-170" data-y="15" data-r="-52" data-start=".42" data-span=".23">
        <path d="M176 291 139 310l-22 80 27 9 34-74Z" className="metal" />
        <circle cx="137" cy="392" r="17" className="joint" />
        <path d="m137 406-10 27m10-27 10 27" stroke="#d7b86f" strokeWidth={5} strokeLinecap="round" />
        <circle cx="176" cy="298" r="11" className="joint" />
      </g>
      <g className="part" data-x="180" data-y="15" data-r="52" data-start=".42" data-span=".23">
        <path d="m324 291 37 19 22 80-27 9-34-74Z" className="metal" />
        <circle cx="363" cy="392" r="17" className="joint" />
        <path d="m363 406 10 27m-10-27-10 27" stroke="#d7b86f" strokeWidth={5} strokeLinecap="round" />
        <circle cx="324" cy="298" r="11" className="joint" />
      </g>
      <g className="part" data-x="0" data-y="220" data-r="0" data-start=".56" data-span=".18">
        <path d="M206 438h88l-9 49h-70l-9-49Z" fill="url(#robotGold)" stroke="#d9c18c" strokeWidth={2} />
        <rect x="229" y="448" width="42" height="21" rx="7" fill="#352b48" />
        <path d="M218 483h64" stroke="#e1c47b" strokeWidth={4} strokeLinecap="round" />
      </g>
      <g className="part" data-x="-85" data-y="145" data-r="-30" data-start=".67" data-span=".2">
        <path d="M211 478h34l-4 63h-29l-7-51 6-12Z" fill="url(#robotMetal)" stroke="#d4b674" strokeWidth={2} />
        <circle cx="227" cy="493" r="8" className="joint" />
        <path d="M214 540h27v36h-51q-8 0-5-9l29-27Z" className="dark-metal" />
        <path d="M190 568h44" stroke="#d5b66e" strokeWidth={4} strokeLinecap="round" />
      </g>
      <g className="part" data-x="85" data-y="145" data-r="30" data-start=".67" data-span=".2">
        <path d="M255 478h34l6 12-7 51h-29l-4-63Z" fill="url(#robotMetal)" stroke="#d4b674" strokeWidth={2} />
        <circle cx="273" cy="493" r="8" className="joint" />
        <path d="M266 540h27l29 27q3 9-5 9h-51v-36Z" className="dark-metal" />
        <path d="M267 568h44" stroke="#d5b66e" strokeWidth={4} strokeLinecap="round" />
      </g>
      <g className="part" data-x="-5" data-y="-110" data-r="0" data-start=".9" data-span=".1">
        <path d="M224 286h52" stroke="#e3c77d" strokeWidth={4} strokeLinecap="round" />
        <circle cx="250" cy="290" r="6" fill="#f2da96" />
        <path d="M250 300v8" stroke="#e3c77d" strokeWidth={3} />
      </g>
    </svg>
  );
}
