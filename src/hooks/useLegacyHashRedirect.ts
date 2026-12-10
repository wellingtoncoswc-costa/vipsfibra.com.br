import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const HASH_REDIRECTS: Record<string, string> = {
  '#planos': '/internet-fibra',
  '#cobertura': '/cobertura',
  '#tvplay': '/vips-mais',
  '#apps': '/vips-mais',
  '#rural': '/internet-rural',
  '#contato': '/atendimento',
}

export function useLegacyHashRedirect() {
  const navigate = useNavigate()

  useEffect(() => {
    const hash = window.location.hash
    const target = HASH_REDIRECTS[hash]
    if (target) {
      navigate(target, { replace: true })
    }
  }, [navigate])
}
