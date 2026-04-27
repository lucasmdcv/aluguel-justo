import { useState } from 'react'
import Header from './components/Header'
import SearchForm from './components/SearchForm'
import ResultCard from './components/ResultCard'

export default function App() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [lastForm, setLastForm] = useState(null)

  const handleSearch = async (formData) => {
    setLoading(true)
    setError('')
    setResult(null)
    setLastForm(formData)

    try {
      const res = await fetch('/.netlify/functions/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || 'Erro ao processar sua solicitação.')
      }

      const data = await res.json()
      setResult(data)

      // Scroll to result
      setTimeout(() => {
        document.getElementById('result')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    } catch (e) {
      setError(e.message || 'Algo deu errado. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-lg mx-auto px-4 pb-12">
        <Header />

        <main className="space-y-6">
          <SearchForm onSearch={handleSearch} loading={loading} />

          {error && (
            <div className="glass-card rounded-2xl p-4 border border-red-500/20 bg-red-500/5 
              text-red-400 text-sm font-body animate-fade-in">
              ⚠️ {error}
            </div>
          )}

          {result && lastForm && (
            <div id="result">
              <div className="flex items-center gap-3 mb-4 opacity-init animate-fade-in">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-xs text-slate-500 uppercase tracking-widest font-body">
                  Resultado
                </span>
                <div className="h-px flex-1 bg-white/10" />
              </div>
              <ResultCard result={result} form={lastForm} />
            </div>
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 py-6 text-center">
        <p className="text-xs text-slate-600 font-body">
          Feito com ❤️ — Projeto open source
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="ml-2 text-emerald-600 hover:text-emerald-400 transition-colors"
          >
            GitHub →
          </a>
        </p>
      </footer>
    </div>
  )
}
