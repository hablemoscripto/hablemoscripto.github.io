import { Engraving, Wheat } from './LessonPlate';
import type { CourseLevelId } from '../../utils/courseUtils';

const marks = (n: number) => Array.from({ length: n }, (_, i) => i);
const ink = '#071e32',
  light = '#ffe6a1',
  aqua = '#7ddbd6',
  blue = '#126285',
  gold = '#ffb536';

function Ledger() {
  return (
    <g stroke={ink} strokeLinejoin="round" strokeWidth="3">
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(205 278) scale(${side} 1)`}>
          <path d="M0 30Q18 16 148 16L117 -80L0 -67" fill={blue} />
          <path d="M0 22Q28 3 140 8L115 -86L0 -72" fill={light} />
          {marks(4).map((i) => (
            <path
              key={i}
              d="M5 18Q45 0 137 5"
              transform={`translate(0 ${-i * 3})`}
              strokeWidth="1"
            />
          ))}
          <path
            d="M0 13Q47 -9 138 -5L110 -94Q42 -101 0 -80Z"
            fill={side === 1 ? '#80d6ce' : '#50b7c6'}
          />
          <path d="M0 10Q34 -6 84 -7Q23 -7 0 -67" fill={blue} stroke="none" />
          {marks(9).map((i) => (
            <path
              key={i}
              transform={`translate(${i} ${i * 7})`}
              d="M11 -73Q43 -87 98 -82"
              stroke={i === 0 ? light : ink}
              strokeWidth={i === 0 ? 3 : 1.2}
            />
          ))}
          {marks(6).map((i) => (
            <path
              key={i}
              transform={`translate(${i * 2} 0)`}
              d="M0 -75Q1 -36 3 -2"
              strokeWidth=".8"
            />
          ))}
          <path d="M72 -88L89 -14M78 -88L95 -14" strokeWidth="1.6" />
        </g>
      ))}
      <path d="M190 300Q205 315 220 300V311Q205 323 190 311Z" fill={gold} />
      <path d="M255 273L267 319L277 305L288 310L276 271" fill="#ed8425" />
    </g>
  );
}

function Market() {
  return (
    <>
      {[
        [-33, 64, 104],
        [-16, 116, 64],
        [7, 172, 80],
      ].map(([a, x, y]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${a}) scale(.87)`}>
          <Wheat />
        </g>
      ))}
      <Ledger />
      <g transform="translate(264 181) rotate(19) scale(.9 1)" stroke="#482913" strokeWidth="3">
        <circle cx="8" r="68" fill="#cd671e" />
        {marks(16).map((i) => (
          <path key={i} transform={`rotate(${i * 11} 8 0)`} d="M8 -68H-4" strokeWidth="1.8" />
        ))}
        <circle r="68" fill={light} />
        <circle r="62" fill={gold} />
        <circle r="55" strokeDasharray="2 5" strokeWidth="4" />
        <circle r="48" fill="#eb8623" />
        <path d="M-42 8Q0 22 42 -14Q26 42 0 43Q-32 40 -42 8" fill={gold} stroke="none" />
        <g transform="translate(0 -37) scale(.51)">
          <path
            d="M0 0V143M0 52Q-43 33 -35 1Q-4 9 0 52M0 92Q-43 77 -43 45Q-6 49 0 92M0 132Q-43 121 -42 86Q-6 95 0 132M0 52Q43 33 35 1Q4 9 0 52M0 92Q43 77 43 45Q6 49 0 92M0 132Q43 121 42 86Q6 95 0 132"
            fill={light}
            strokeWidth="5"
          />
        </g>
      </g>
    </>
  );
}

function Inquiry() {
  return (
    <g stroke={ink} strokeWidth="3" strokeLinejoin="round">
      <g transform="translate(104 65) rotate(-14 65 90)">
        <path d="M0 0H95L130 35V180H0Z" fill={aqua} />
        <path d="M95 0V35H130M17 28H71M17 37H55" fill={blue} />
        {marks(10).map((i) => (
          <path key={i} d={`M17 ${55 + i * 9}h${i % 3 === 0 ? 47 : 85}`} strokeWidth="1.8" />
        ))}
      </g>
      <Ledger />
      <g transform="translate(232 147) rotate(-37)">
        <path d="M-11 68V117H11V68" fill={gold} />
        <path d="M-14 105Q-20 117 -14 128L-20 218Q0 243 20 218L14 128Q20 117 14 105Z" fill={blue} />
        {marks(16).map((i) => (
          <path key={i} d={`M-13 ${133 + i * 5}q12 6 26 0`} strokeWidth="1.4" />
        ))}
        <path d="M-9 132L-13 207" stroke={aqua} />
        <path
          d="M-18 105Q0 110 18 105V119Q0 125 -18 119ZM-21 211Q0 219 21 211V222Q0 244 -21 222Z"
          fill={gold}
        />
        <circle cy="7" r="85" fill="#b96121" />
        <circle r="85" fill={gold} />
        <circle r="79" stroke={light} strokeWidth="4" />
        <circle r="73" strokeDasharray="1 4" />
        <circle r="68" fill="#0c415c" />
        <circle r="61" fill={blue} stroke={aqua} strokeWidth="1.5" />
        <g transform="rotate(37)">
          {marks(5).map((i) => (
            <path key={i} d={`M-44 ${i * 16 - 30}h88`} stroke={aqua} opacity=".6" strokeWidth="1" />
          ))}
          {[26, 44, 72, 33].map((h, i) => (
            <path key={i} d={`M${-36 + i * 19} 38v-${h}h14v${h}Z`} fill={i === 2 ? gold : aqua} />
          ))}
          <path
            d="M-53 -9Q-46 -45 -9 -52M-47 -5Q-44 -23 -33 -30"
            stroke={light}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      </g>
    </g>
  );
}

function Beacon() {
  return (
    <g stroke={ink} strokeWidth="3" strokeLinejoin="round">
      <path d="M-39 0L-19 -134H19L39 0Z" fill={aqua} />
      <path d="M8 -132L9 -3H39L19 -132" fill={blue} />
      {marks(18).map((i) => (
        <path
          key={i}
          d={`M${-18 - i} ${-125 + i * 7}q${18 + i} 7 ${36 + i * 2} 0`}
          strokeWidth="1.1"
        />
      ))}
      {marks(7).map((i) => (
        <path key={i} d={`M${9 + i} -126L${11 + 4 * i} -7`} strokeWidth=".9" />
      ))}
      <path d="M-22 -112L24 -83L28 -58L-25 -88ZM-30 -63L33 -30L37 -6L-34 -39Z" fill={blue} />
      <path d="M-8 -3V-25a8 8 0 0 1 16 0V-3" fill={ink} />
      <path d="M-33 -145H33L21 -129H-21Z" fill={gold} />
      <path d="M-22 -146V-181H22V-146Z" fill={light} />
      <path d="M-22 -146V-181H-10V-146M10 -146V-181H22V-146" fill={gold} />
      <path d="M-8 -181V-145M8 -181V-145M0 -202V-215M-32 -145V-159H32V-145" />
      <path d="M-30 -181Q0 -225 30 -181Z" fill={blue} />
      <path d="M-20 -185Q-13 -196 0 -200" stroke={aqua} />
      <circle cy="-213" r="4" fill={gold} />
      <path d="M-69 5L-46 -17L-27 -11L-17 -18L35 -13L49 -18L75 5L32 14H-27Z" fill="#0a4057" />
      <path
        d="M-62 4L-45 -12L-31 -8L-46 4M-25 3L-12 -11L28 -9M35 0L48 -13L62 2"
        stroke={aqua}
        strokeWidth="2"
      />
    </g>
  );
}

function Network() {
  return (
    <>
      <path
        d="M90 164L208 115L321 164L90 164"
        stroke={light}
        strokeWidth="4"
        strokeDasharray="11 5 3 5"
      />
      {[
        [92, 267, 0.63],
        [322, 267, 0.63],
        [207, 281, 1.01],
      ].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <Beacon />
        </g>
      ))}
      {marks(4).map((i) => (
        <path
          key={i}
          transform={`translate(${i * 3} ${i * 6})`}
          d="M57 281q32 -18 62 0t62 0t62 0t62 0t62 0"
          stroke={i % 2 ? aqua : blue}
          strokeWidth="2"
        />
      ))}
    </>
  );
}
export default function LevelPlate({ id }: { id: CourseLevelId }) {
  return (
    <Engraving className="level-art">
      {id === 'beginner' ? <Market /> : id === 'intermediate' ? <Inquiry /> : <Network />}
    </Engraving>
  );
}
