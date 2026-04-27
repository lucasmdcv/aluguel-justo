import { useState } from 'react'

const AMENITIES = [
  { id: 'pool', label: 'Piscina', icon: '🏊' },
  { id: 'gym', label: 'Academia', icon: '🏋️' },
  { id: 'gourmet', label: 'Área Gourmet', icon: '🍖' },
  { id: 'concierge', label: 'Portaria 24h', icon: '🛡️' },
  { id: 'pet', label: 'Pet Friendly', icon: '🐾' },
  { id: 'furnished', label: 'Mobiliado', icon: '🛋️' },
]

const PROPERTY_TYPES = ['Apartamento', 'Casa', 'Kitnet/Studio', 'Cobertura', 'Flat']

export default function SearchForm({ onSearch, loading }) {
  const [form, setForm] = useState({
    cep: '',
    area: '',
    type: 'Apartamento',
    bedrooms: 2,
    bathrooms: 1,
    parking: 1,
    floor: '',
    value: '',
    amenities: [],
  })
  const [cepData, setCepData] = useState(null)
  const [cepLoading, setCepLoading] = useState(false)
  const [cepError, setCepError] = useState('')

  const formatCep = (v) => v.replace(/\D/g, '').replace(/^(\d{5})(\d)/, '$1-$2').slice(0, 9)

  const handleCepChange = async (e) => {
    const raw = e.target.value.replace(/\D/g, '')
    setForm(f => ({ ...f, cep: formatCep(e.target.value) }))
    setCepError('')
    if (raw.length === 8) {
      setCepLoading(true)
      try {
        const res = await fetch(`https://viacep.com.br/ws/${raw}/json/`)
        const data = await res.json()
        if (data.erro) {
          setCepError('CEP não encontrado.')
          setCepData(null)
        } else {
          setCepData(data)
        }
      } catch {
        setCepError('Erro ao buscar o CEP.')
      } finally {
        setCepLoading(false)
      }
    } else {
      setCepData(null)
    }
  }

  const toggleAmenity = (id) => {
    setForm(f => ({
      ...f,
      amenities: f.amenities.includes(id)
        ? f.amenities.filter(a => a !== id)
        : [...f.amenities, id],
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!cepData) return
    onSearch({ ...form, address: cepData })
  }

  const isValid = cepData && form.area && form.value

  return (
    <form onSubmit={handleSubmit} className="space-y-6 opacity-init animate-fade-up section-delay-2">

      {/* CEP */}
      <div className="glass-card rounded-2xl p-6 space-y-5">
        <h2 className="font-display text-lg text-slate-200 font-semibold">
          📍 Localização
        </h2>

        <div>
          <label className="label-text">CEP do Imóvel</label>
          <div className="relative">
            <input
              className="input-field pr-10"
              placeholder="00000-000"
              value={form.cep}
              onChange={handleCepChange}
              maxLength={9}
            />
            {cepLoading && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
              </div>
            )}
          </div>
          {cepError && <p className="text-red-400 text-xs mt-1.5">{cepError}</p>}
          {cepData && (
            <div className="mt-2 flex items-center gap-2 text-emerald-400 text-xs font-medium">
              <span>✓</span>
              <span>{cepData.logradouro}, {cepData.bairro} — {cepData.localidade}/{cepData.uf}</span>
            </div>
          )}
        </div>
      </div>

      {/* Imóvel */}
      <div className="glass-card rounded-2xl p-6 space-y-5">
        <h2 className="font-display text-lg text-slate-200 font-semibold">
          🏠 Características do Imóvel
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label-text">Tipo</label>
            <select
              className="input-field"
              value={form.type}
              onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
            >
              {PROPERTY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="label-text">Área (m²)</label>
            <input
              className="input-field"
              type="number"
              placeholder="Ex: 75"
              value={form.area}
              onChange={e => setForm(f => ({ ...f, area: e.target.value }))}
              min="10"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { key: 'bedrooms', label: 'Quartos', icon: '🛏️', min: 0, max: 10 },
            { key: 'bathrooms', label: 'Banheiros', icon: '🚿', min: 1, max: 8 },
            { key: 'parking', label: 'Vagas', icon: '🚗', min: 0, max: 6 },
          ].map(({ key, label, icon, min, max }) => (
            <div key={key}>
              <label className="label-text">{icon} {label}</label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setForm(f => ({ ...f, [key]: Math.max(min, f[key] - 1) }))}
                  className="w-8 h-8 rounded-lg bg-navy-800 hover:bg-navy-700 text-slate-300 
                    flex items-center justify-center text-lg transition-colors border border-white/10"
                >−</button>
                <span className="font-display text-xl font-semibold text-slate-100 w-6 text-center">
                  {form[key]}
                </span>
                <button
                  type="button"
                  onClick={() => setForm(f => ({ ...f, [key]: Math.min(max, f[key] + 1) }))}
                  className="w-8 h-8 rounded-lg bg-navy-800 hover:bg-navy-700 text-slate-300 
                    flex items-center justify-center text-lg transition-colors border border-white/10"
                >+</button>
              </div>
            </div>
          ))}
        </div>

        {form.type === 'Apartamento' || form.type === 'Cobertura' ? (
          <div>
            <label className="label-text">Andar (opcional)</label>
            <input
              className="input-field"
              type="number"
              placeholder="Ex: 5"
              value={form.floor}
              onChange={e => setForm(f => ({ ...f, floor: e.target.value }))}
              min="1"
            />
          </div>
        ) : null}
      </div>

      {/* Comodidades */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="font-display text-lg text-slate-200 font-semibold mb-4">
          ✨ Comodidades
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {AMENITIES.map(({ id, label, icon }) => {
            const active = form.amenities.includes(id)
            return (
              <button
                key={id}
                type="button"
                onClick={() => toggleAmenity(id)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-body 
                  transition-all duration-200 border ${
                  active
                    ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300'
                    : 'bg-white/3 border-white/8 text-slate-400 hover:border-white/20 hover:text-slate-300'
                }`}
              >
                <span>{icon}</span>
                <span>{label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Valor */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="font-display text-lg text-slate-200 font-semibold mb-4">
          💰 Valor Pedido
        </h2>
        <div>
          <label className="label-text">Aluguel mensal (R$)</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">
              R$
            </span>
            <input
              className="input-field pl-10"
              type="number"
              placeholder="2.500"
              value={form.value}
              onChange={e => setForm(f => ({ ...f, value: e.target.value }))}
              min="100"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={!isValid || loading}
        className="btn-primary w-full text-base py-4 flex items-center justify-center gap-3"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-navy-900 border-t-transparent rounded-full animate-spin" />
            Analisando o mercado...
          </>
        ) : (
          <>
            <span>🔍</span>
            Analisar Aluguel
          </>
        )}
      </button>
    </form>
  )
}
