import { Link } from 'react-router-dom'

type ShortcutCardProps = {
  icon: React.ReactNode
  title: string
  subtitle: string
  href: string
  external?: boolean
}

export default function ShortcutCard({ icon, title, subtitle, href, external = true }: ShortcutCardProps) {
  const className = 'bg-brand-navy rounded-2xl p-6 flex flex-col gap-3 hover:bg-brand-navy-mid transition-colors'
  const content = (
    <>
      <div className="w-10 h-10 rounded-lg border border-white/30 text-white flex items-center justify-center">{icon}</div>
      <div>
        <p className="text-white font-display font-semibold">{title}</p>
        <p className="text-brand-green text-sm">{subtitle}</p>
      </div>
    </>
  )

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    )
  }

  return (
    <Link to={href} className={className}>
      {content}
    </Link>
  )
}
