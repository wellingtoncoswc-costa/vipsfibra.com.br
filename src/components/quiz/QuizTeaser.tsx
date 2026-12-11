import { Link } from 'react-router-dom'

/** Chamada para o quiz, usada na home e na página de Internet Fibra. */
export default function QuizTeaser() {
  return (
    <div className="relative overflow-hidden rounded-3xl gradient-navy px-6 py-8 sm:px-10 sm:py-10 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
      <div className="flex gap-2 text-4xl shrink-0" aria-hidden="true">
        {['🍿', '🎮', '💼'].map((e, i) => (
          <span key={e} className="quiz-bob inline-block" style={{ animationDelay: `${i * 0.3}s` }}>
            {e}
          </span>
        ))}
      </div>
      <div className="flex-1">
        <p className="font-display font-bold text-xl sm:text-2xl text-white">Não sabe qual plano escolher?</p>
        <p className="text-white/70 mt-1">Responda 5 perguntas, junte XP e descubra a velocidade certa para a sua casa.</p>
      </div>
      <Link
        to="/qual-plano"
        className="quiz-cta shrink-0 gradient-green text-brand-navy font-bold px-7 py-3.5 rounded-full motion-safe:hover:scale-105 motion-safe:transition-transform"
      >
        Fazer o quiz
      </Link>
    </div>
  )
}
