import HeroBackdrop from '../components/shared/HeroBackdrop'
import PlanQuiz from '../components/quiz/PlanQuiz'

export default function QualPlano() {
  return (
    <section className="gradient-hero min-h-[85vh] flex items-center relative overflow-hidden pt-28 pb-20">
      <HeroBackdrop />
      <div className="relative z-10 w-full px-4 sm:px-6">
        <PlanQuiz />
      </div>
    </section>
  )
}
