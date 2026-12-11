import { useState } from 'react'
import type { FormEvent } from 'react'
import { findCoverage, normalizePlace } from '../data/coverage'
import type { CoverageLocation } from '../data/coverage'
import { waLink } from '../data/contacts'
import WhatsAppIcon from './shared/WhatsAppIcon'

type Result =
  | { kind: 'found'; place: string; location: CoverageLocation }
  | { kind: 'not-found'; place: string }
  | { kind: 'cep-not-found'; cep: string }
  | { kind: 'cep-error'; cep: string }
  | { kind: 'hint'; text: string }

type ViaCepResponse = { erro?: boolean | string; bairro?: string; localidade?: string; uf?: string }

function formatCep(digits: string) {
  return `${digits.slice(0, 5)}-${digits.slice(5)}`
}

async function lookupCep(cep: string): Promise<ViaCepResponse | null> {
  try {
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
    if (!res.ok) return null
    return (await res.json()) as ViaCepResponse
  } catch {
    return null
  }
}

/**
 * Consulta de cobertura: a pessoa digita cidade, comunidade, bairro ou CEP.
 * CEP é traduzido em bairro e cidade pelo ViaCEP (serviço público e gratuito).
 * Toda resposta termina no WhatsApp, com a mensagem já preenchida.
 */
export default function CoverageCheck({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<Result | null>(null)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const text = query.trim()
    if (!text) return
    const digits = text.replace(/\D/g, '')
    const looksLikeCep = digits.length === 8 && /^[\d.\-\s]+$/.test(text)

    if (/^[\d.\-\s]+$/.test(text) && digits.length !== 8) {
      return setResult({ kind: 'hint', text: 'O CEP tem 8 números. Confira ou digite o nome do seu bairro ou cidade.' })
    }
    if (!looksLikeCep) {
      if (normalizePlace(text).length < 3) {
        return setResult({ kind: 'hint', text: 'Digite pelo menos 3 letras do nome do seu bairro ou cidade.' })
      }
      const location = findCoverage(text)
      const place = location && normalizePlace(text) === normalizePlace(location.name) ? location.name : text
      setResult(location ? { kind: 'found', place, location } : { kind: 'not-found', place: text })
      return
    }

    setLoading(true)
    const data = await lookupCep(digits)
    setLoading(false)
    const cep = formatCep(digits)
    if (!data) return setResult({ kind: 'cep-error', cep })
    if (data.erro === true || data.erro === 'true') return setResult({ kind: 'cep-not-found', cep })
    const place = [data.bairro, data.localidade].filter(Boolean).join(', ') || cep
    const location = findCoverage(data.bairro, data.localidade)
    setResult(location ? { kind: 'found', place: `${place} (CEP ${cep})`, location } : { kind: 'not-found', place: `${place} (CEP ${cep})` })
  }

  const dark = tone === 'dark'
  const text = dark ? 'text-white' : 'text-brand-navy'
  const muted = dark ? 'text-white/70' : 'text-gray-600'

  let message = ''
  let waText = ''
  if (result?.kind === 'found') {
    message = `A Vip's Fibra atende ${result.location.name} com ${result.location.type.toLowerCase()}. Mande seu endereço no WhatsApp para confirmarmos a sua rua.`
    waText = `Olá! Quero contratar a Vip's Fibra. Moro em ${result.place}. Tem cobertura na minha rua?`
  } else if (result?.kind === 'not-found') {
    message = `Ainda não encontramos ${result.place} na nossa lista, mas a rede cresce sempre. Fale com a gente para confirmar.`
    waText = `Olá! Quero saber se a Vip's Fibra atende ${result.place}.`
  } else if (result?.kind === 'cep-not-found') {
    message = `Não achamos o CEP ${result.cep}. Confira os números ou digite o nome do seu bairro ou cidade.`
    waText = `Olá! Quero saber se a Vip's Fibra atende o CEP ${result.cep}.`
  } else if (result?.kind === 'hint') {
    message = result.text
  } else if (result?.kind === 'cep-error') {
    message = `Não deu para consultar o CEP ${result.cep} agora. Fale com a gente no WhatsApp que verificamos para você.`
    waText = `Olá! Quero saber se a Vip's Fibra atende o CEP ${result.cep}.`
  }

  return (
    <div className="max-w-xl mx-auto w-full">
      <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3" role="search">
        <label htmlFor="coverage-query" className="sr-only">
          Cidade, bairro ou CEP
        </label>
        <input
          id="coverage-query"
          type="text"
          inputMode="text"
          autoComplete="postal-code"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Digite sua cidade, bairro ou CEP"
          className="flex-1 rounded-full px-5 py-3.5 text-brand-navy bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green"
        />
        <button
          type="submit"
          disabled={loading}
          className="gradient-green text-brand-navy font-semibold px-7 py-3.5 rounded-full hover:opacity-90 transition-opacity disabled:opacity-60"
        >
          {loading ? 'Consultando...' : 'Consultar'}
        </button>
      </form>

      <div aria-live="polite" className="mt-5 min-h-[1px]">
        {result && (
          <div className={`rounded-2xl p-5 text-left ${dark ? 'bg-white/10 border border-white/20' : 'bg-brand-cream'}`}>
            <p className={`${result.kind === 'found' ? text : muted} font-medium ${waText ? 'mb-4' : ''}`}>
              {result.kind === 'found' && <span className="text-brand-green font-semibold">Boa notícia! </span>}
              {message}
            </p>
            {waText && (
              <a
                href={waLink(waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Falar no WhatsApp
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
