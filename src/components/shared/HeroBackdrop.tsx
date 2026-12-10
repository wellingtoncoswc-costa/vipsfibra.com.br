/**
 * Animated background for the dark hero sections: fiber lines with light pulses
 * travelling along them and two soft glows drifting slowly. Pure CSS/SVG,
 * transform/opacity/stroke-dashoffset only; everything stops under
 * prefers-reduced-motion (see .fiber-pulse, .hero-glow in index.css).
 */
const FIBERS = [
  { d: 'M-50 520 C 250 420, 450 620, 750 470 S 1250 300, 1500 380', color: '#00D437', width: 2, dur: 7, delay: 0 },
  { d: 'M-50 600 C 300 520, 500 700, 800 560 S 1250 420, 1500 500', color: '#2A4E9A', width: 2, dur: 9, delay: 1.5 },
  { d: 'M-50 360 C 200 300, 520 460, 820 330 S 1200 160, 1500 240', color: '#00D437', width: 1.5, dur: 8, delay: 3 },
  { d: 'M-50 680 C 350 640, 600 760, 900 640 S 1300 560, 1500 600', color: '#00D437', width: 1, dur: 11, delay: 0.8 },
  { d: 'M-50 250 C 300 180, 600 320, 900 220 S 1250 100, 1500 140', color: '#2A4E9A', width: 1.5, dur: 10, delay: 4.5 },
]

export default function HeroBackdrop() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <div className="hero-glow hero-glow-a absolute -top-32 -right-24 w-[28rem] h-[28rem] rounded-full bg-brand-green/20 blur-3xl" />
      <div className="hero-glow hero-glow-b absolute -bottom-40 left-[-6rem] w-[32rem] h-[32rem] rounded-full bg-brand-navy-light/40 blur-3xl" />

      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {FIBERS.map((f, i) => (
          <g key={i}>
            <path d={f.d} stroke={f.color} strokeWidth={f.width} opacity={0.18} />
            <path
              d={f.d}
              stroke={f.color}
              strokeWidth={f.width + 1}
              strokeLinecap="round"
              pathLength={1000}
              className="fiber-pulse"
              style={{ animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s` }}
            />
          </g>
        ))}
      </svg>

      <div
        className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'radial-gradient(circle, #00D437 1px, transparent 1px)', backgroundSize: '32px 32px' }}
      />
    </div>
  )
}
