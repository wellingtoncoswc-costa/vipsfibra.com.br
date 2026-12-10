/**
 * The VF icon floating over expanding "signal" rings and a slowly turning orbit.
 * Decorative only (aria-hidden); motion stops under prefers-reduced-motion.
 */
export default function HeroEmblem({ className = '' }: { className?: string }) {
  return (
    <div className={`relative aspect-square ${className}`} aria-hidden="true">
      <span className="signal-ring absolute inset-[12%] rounded-full border-2 border-brand-green/50" />
      <span className="signal-ring absolute inset-[12%] rounded-full border-2 border-brand-green/50" style={{ animationDelay: '1.3s' }} />
      <span className="signal-ring absolute inset-[12%] rounded-full border-2 border-brand-green/50" style={{ animationDelay: '2.6s' }} />

      <div className="orbit absolute inset-[2%] rounded-full border border-dashed border-white/15">
        <span className="absolute -top-1.5 left-1/2 -ml-1.5 w-3 h-3 rounded-full bg-brand-green shadow-[0_0_12px_4px_rgba(0,212,55,0.6)]" />
      </div>

      <div className="absolute inset-[14%] rounded-full bg-brand-green/10 blur-2xl" />
      <img
        src="/hero-emblem.png"
        alt=""
        width={560}
        height={560}
        decoding="async"
        className="emblem-float relative w-[72%] h-auto mx-auto top-[14%] drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]"
      />
    </div>
  )
}
