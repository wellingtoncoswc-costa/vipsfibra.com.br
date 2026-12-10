export default function FiberGraphic() {
  return (
    <svg className="w-full max-w-xs opacity-90" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 200 Q150 50 300 200 T600 200" stroke="#00D437" strokeWidth="2" fill="none" />
      <path d="M0 220 Q150 70 300 220 T600 220" stroke="#00D437" strokeWidth="1.5" fill="none" />
      <path d="M0 240 Q150 90 300 240 T600 240" stroke="#00D437" strokeWidth="1" fill="none" />
      <circle cx="300" cy="200" r="80" stroke="#00D437" strokeWidth="0.5" fill="none" opacity="0.5" />
      <circle cx="300" cy="200" r="140" stroke="#00D437" strokeWidth="0.5" fill="none" opacity="0.3" />
      <circle cx="300" cy="200" r="200" stroke="#00D437" strokeWidth="0.5" fill="none" opacity="0.2" />
    </svg>
  )
}
