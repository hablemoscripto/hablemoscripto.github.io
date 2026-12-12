import { useId, type ReactNode } from 'react';
// A small illustrated plate for the opening story. The orbit, sun and
// engraved waves recur throughout the course, with a different central motif.
import { Bitcoin, type LucideIcon } from 'lucide-react';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export function Wheat() {
  return (
    <g stroke="#382817" strokeWidth="1.1" strokeLinejoin="round">
      <path d="M0 34Q-8 116 0 249" fill="none" stroke="#e89934" strokeWidth="4" />
      {[-1, 1].map((direction) => (
        <g key={direction} transform={`scale(${direction} 1)`}>
          {range(8).map((i) => (
            <g key={i} transform={`translate(-2 ${22 + i * 14}) rotate(${i * 1.7})`}>
              <path
                d="M-1 24Q19 19 15 -4Q1 5 -1 24"
                fill={direction === 1 ? '#ffc04b' : '#f39223'}
              />
              <path d="M1 20L14 -2L21 -27" fill="none" stroke="#ffe6a1" strokeWidth="1.35" />
            </g>
          ))}
        </g>
      ))}
      <path d="M0 44Q-15 27 1 0Q12 32 0 44" fill="#ffcf60" />
      <path d="M-4 199Q-31 188 -39 119Q-12 146 -4 199" fill="#e68120" />
      <path d="M-5 193L-33 138" stroke="#ffd16a" />
    </g>
  );
}

function Fish() {
  return (
    <g
      transform="translate(21 213) rotate(-16 147 53)"
      stroke="#071e32"
      strokeWidth="2.6"
      strokeLinejoin="round"
    >
      <path d="M97 22 Q110 -2 173 -10L165 34M150 83L197 102L185 65" fill="#5abecc" />
      <path
        d="M1 49C53 -11 137 -9 219 41 Q242 43 281 10Q279 38 266 52Q280 72 278 98Q246 69 221 66C130 116 58 119 1 49Z"
        fill="#ffe4a3"
      />
      <path
        d="M3 49C53 -11 137 -9 219 41 Q242 43 281 10L257 50L278 98Q246 69 221 66C154 45 63 108 3 49Z"
        fill="#50b7c6"
      />
      <path d="M3 49C53 -11 137 -9 219 41C149 11 112 21 69 35Z" fill="#126285" />
      <path d="M77 15Q113 45 73 89M70 20Q96 51 66 83M2 49L25 58" fill="none" />
      <circle cx="49" cy="42" r="11" fill="#ffd17b" />
      <circle cx="49" cy="42" r="6" fill="#051b34" />
      <circle cx="51" cy="40" r="2" fill="white" stroke="none" />
      <g fill="none" strokeWidth="1.5">
        {range(4).map((r) =>
          range(7 - r).map((i) => (
            <path
              key={r + '-' + i}
              transform={`translate(${98 + i * 14 + r * 4} ${27 + r * 11 + i * i * 0.4})`}
              d="M0 0q13 4 0 10"
              stroke={r === 1 ? '#ffeab5' : '#105376'}
            />
          ))
        )}
        {range(5).map((i) => (
          <path
            key={i}
            d={`M230 53L${263 + i * 3} ${47 - i * 6}M231 57L${263 + i * 3} ${62 + i * 6}`}
            stroke="#18526d"
          />
        ))}
      </g>
      <path d="M99 61Q125 56 145 80Q113 85 99 61Z" fill="#1a7798" />
      <path d="M106 64L136 77M94 93Q153 86 201 68" fill="none" stroke="#aa692a" strokeWidth="1.3" />
    </g>
  );
}

export default function LessonPlate({ id, icon }: { id: number; icon: LucideIcon }) {
  const Mark = id === 4 ? Bitcoin : icon;
  return (
    <Engraving>
      {id === 1 ? (
        <>
          {[
            [-14, 200, 65],
            [9, 290, 51],
            [25, 375, 94],
          ].map(([a, x, y]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
              <Wheat />
            </g>
          ))}
          <Fish />
        </>
      ) : (
        <>
          <circle cx="206" cy="193" r="97" stroke="#603411" strokeWidth="2" />
          <circle cx="206" cy="193" r="92" stroke="#ffe69a" strokeWidth="4" strokeDasharray="1 5" />
          <circle cx="206" cy="193" r="82" fill="#ffb536" stroke="#9d561b" strokeWidth="2" />
          <Mark x="146" y="133" width="120" height="120" stroke="#10263d" strokeWidth="1.65" />
        </>
      )}
    </Engraving>
  );
}
export function Engraving({
  children,
  className = 'lesson-plate',
}: {
  children: ReactNode;
  className?: string;
}) {
  const key = useId();
  return (
    <svg aria-hidden="true" viewBox="0 0 420 400" className={className} fill="none">
      <defs>
        <linearGradient id={key + 'sun'} x2="0" y2="1">
          <stop stopColor="#ffdd83" />
          <stop offset="1" stopColor="#de691a" />
        </linearGradient>
        <pattern id={key + 'hatch'} width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 4.5H5" stroke="#8d4519" strokeWidth=".8" />
        </pattern>
      </defs>
      <circle cx="206" cy="193" r="157" stroke="#82bfce" strokeOpacity=".32" />
      <circle
        cx="206"
        cy="193"
        r="169"
        stroke="#94bec2"
        strokeDasharray="1 7"
        strokeWidth="2"
        opacity=".5"
      />
      <circle cx="206" cy="193" r="115" fill={'url(#' + key + 'sun)'} />
      <path d="M91 193a115 115 0 0 0 230 0" fill={'url(#' + key + 'hatch)'} />
      {range(27).map((i) => (
        <path
          key={i}
          d={`M206 64v-${i % 3 === 0 ? 18 : 9}`}
          transform={`rotate(${i * 6 - 90} 206 193)`}
          stroke="#f7bf63"
          opacity=".75"
        />
      ))}
      {[
        [64, 116, 1],
        [143, 61, 0.52],
        [39, 190, 0.5],
        [342, 288, 0.9],
        [385, 188, 0.7],
        [165, 351, 0.5],
      ].map(([x, y, s]) => (
        <path
          key={x}
          transform={`translate(${x} ${y}) scale(${s})`}
          d="M0 -16Q1 -1 12 0Q1 1 0 16Q-1 1 -12 0Q-1 -1 0 -16"
          fill="#ffe499"
        />
      ))}
      {range(9).map((i) => (
        <path
          key={i}
          d="M42 285q38 -26 84 0t84 0t84 0t84 0"
          transform={`translate(${(i % 2) * 7} ${i * 7})`}
          stroke={i % 3 === 0 ? '#7ddbd6' : '#2b93a4'}
          strokeWidth={i % 3 === 0 ? 2 : 1}
          opacity={1 - i * 0.095}
        />
      ))}
      {children}
    </svg>
  );
}
