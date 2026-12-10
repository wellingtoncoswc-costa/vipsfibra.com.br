import { Link } from 'react-router-dom'

type ServiceCardProps = { icon: React.ReactNode; title: string; to: string }

export default function ServiceCard({ icon, title, to }: ServiceCardProps) {
  return (
    <Link
      to={to}
      className="bg-white rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform shadow-lg"
    >
      <div className="w-14 h-14 rounded-xl bg-brand-cream text-brand-green flex items-center justify-center">{icon}</div>
      <span className="font-display font-semibold text-brand-navy">{title}</span>
    </Link>
  )
}
