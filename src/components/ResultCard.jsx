function formatCurrency(v) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(v)
}

const VERDICT_CONFIG = {
  abaixo: {
    label: 'Abaixo do Mercado',
    icon: '📉',
    color: 'text-sky-400',
    bg: 'bg-sky-400/10 border-sky-400/20',
    bar: 'bg-sky-400',
    desc: 'Ótima oportunidade! O valor está abaixo da média da região.',
  },
  justo: {
    label: 'Preço Justo',
    icon: '✅',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10 border-emerald-400/20',
    bar: 'bg-emerald-400',
    desc: 'O valor cobrado está dentro da faixa esperada para o perfil do imóvel.',
  },
  acima: {
    label: 'Acima do Mercado',
    icon: '⚠️',
    color: 'text-amber-400',
    bg: 'bg-amber-400/10 border-amber-400/20',
    bar: 'bg-amber-400',
    desc: 'O valor está acima da média. Vale negociar ou comparar outras opções.',
  },
  muito_acima: {
    label: 'Muito Acima',
    icon: '🚨',
    color: 'text-red-400',
    bg: 'bg-red-400/10 border-red-400/20',
    bar: 'bg-red-400',
    desc: 'Valor significativamente acima do mercado. Alta chance de superpreço.',
  },
}

export default function ResultCard({ result, form }) {
  const { verdict, min, max, median, analysis, tips, pricePerM2 } = result
  const cfg = VERDICT_CONFIG[verdict] || VERDICT_CONFIG.justo
  const requestedValue = Number(form.value)

  // Position on scale (0-100%)
  const scaleMin = min * 0.8
  const scaleMax = max * 1.2
  const requestedPos = Math.min(100, Math.max(0, ((requestedValue - scaleMin) / (scaleMax - scaleMin)) * 100))
  const medianPos = Math.min(100, Math.max(0, ((median - scaleMin) / (scaleMax - scaleMin)) * 100))

  return (
    <div className="space-y-4 opacity-init animate-fade-up">

      {/* Verdict banner */}
      <div className={`glass-card rounded-2xl p-6 border ${cfg.bg}`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-body font-medium uppercase tracking-widest text-slate-400 mb-2">
              Veredito
            </p>
            <h3 className={`font-display text-2xl font-bold ${cfg.color} mb-1`}>
              {cfg.icon} {cfg.label}
            </h3>
            <p className="font-body text-slate-400 text-sm leading-relaxed">
              {cfg.desc}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Valor pedido</p>
            <p className={`font-display text-2xl font-bold ${cfg.color}`}>
              {formatCurrency(requestedValue)}
            </p>
            {form.area && (
              <p className="text-xs text-slate-500 mt-0.5">
                {formatCurrency(requestedValue / Number(form.area))}/m²
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Price range visual */}
      <div className="glass-card rounded-2xl p-6">
        <p className="label-text mb-4">Faixa de Preços na Região</p>

        <div className="flex justify-between text-xs text-slate-500 font-body mb-2">
          <span>Mínimo estimado</span>
          <span>Máximo estimado</span>
        </div>

        {/* Range bar */}
        <div className="relative h-3 bg-navy-800 rounded-full mb-2">
          {/* Market range fill */}
          <div
            className="absolute top-0 h-full bg-emerald-500/30 rounded-full"
            style={{
              left: `${((min - scaleMin) / (scaleMax - scaleMin)) * 100}%`,
              width: `${((max - min) / (scaleMax - scaleMin)) * 100}%`,
            }}
          />
          {/* Median marker */}
          <div
            className="absolute top-1/2 -translate-y-1/2 w-1 h-5 bg-emerald-400 rounded-full"
            style={{ left: `${medianPos}%` }}
            title={`Mediana: ${formatCurrency(median)}`}
          />
          {/* Requested value marker */}
          <div
            className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-navy-950 ${cfg.bar} shadow-lg z-10`}
            style={{ left: `${requestedPos}%` }}
          />
        </div>

        <div className="flex justify-between text-sm font-body font-medium mt-3">
          <span className="text-slate-400">{formatCurrency(min)}</span>
          <div className="text-center">
            <p className="text-xs text-slate-500">Mediana</p>
            <p className="text-emerald-400 font-semibold">{formatCurrency(median)}</p>
          </div>
          <span className="text-slate-400">{formatCurrency(max)}</span>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Mínimo', value: formatCurrency(min), sub: 'na região' },
          { label: 'Mediana', value: formatCurrency(median), sub: 'referência', highlight: true },
          { label: 'Máximo', value: formatCurrency(max), sub: 'na região' },
        ].map(({ label, value, sub, highlight }) => (
          <div
            key={label}
            className={`glass-card rounded-xl p-4 text-center ${highlight ? 'border-emerald-500/30' : ''}`}
          >
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">{label}</p>
            <p className={`font-display text-lg font-bold ${highlight ? 'text-emerald-400' : 'text-slate-200'}`}>
              {value}
            </p>
            <p className="text-xs text-slate-600 mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      {/* Analysis */}
      <div className="glass-card rounded-2xl p-6">
        <p className="label-text mb-3">📊 Análise</p>
        <p className="font-body text-slate-300 text-sm leading-relaxed">{analysis}</p>
      </div>

      {/* Tips */}
      {tips && tips.length > 0 && (
        <div className="glass-card rounded-2xl p-6">
          <p className="label-text mb-3">💡 Dicas</p>
          <ul className="space-y-2">
            {tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm font-body text-slate-300">
                <span className="text-emerald-400 mt-0.5 shrink-0">→</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Price per m2 */}
      {pricePerM2 && (
        <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="label-text mb-0.5">Preço por m² pedido</p>
            <p className="font-display text-xl font-bold text-slate-200">
              {formatCurrency(requestedValue / Number(form.area))}/m²
            </p>
          </div>
          <div className="text-right">
            <p className="label-text mb-0.5">Média da região</p>
            <p className="font-display text-xl font-bold text-emerald-400">
              {formatCurrency(pricePerM2)}/m²
            </p>
          </div>
        </div>
      )}

      <p className="text-center text-xs text-slate-600 font-body pb-6">
        Estimativa baseada em análise de IA com dados de mercado. Não substitui avaliação imobiliária profissional.
      </p>
    </div>
  )
}
