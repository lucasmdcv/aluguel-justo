export default function Header() {
  return (
    <header className="relative pt-16 pb-12 text-center overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 
          bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2" />
      </div>

      <div className="relative z-10 opacity-init animate-fade-up section-delay-1">
        <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 
          rounded-full px-4 py-1.5 text-emerald-400 text-xs font-body font-medium tracking-widest 
          uppercase mb-6">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse-slow" />
          Powered by IA
        </div>

        <h1 className="font-display text-5xl md:text-6xl font-bold text-slate-50 mb-4 leading-tight">
          Aluguel
          <span className="italic font-light text-emerald-400"> Justo</span>
        </h1>

        <p className="font-body text-slate-400 text-lg max-w-md mx-auto leading-relaxed">
          Descubra se o valor do imóvel que você está analisando está dentro da{' '}
          <span className="text-slate-300 font-medium">média da região</span>.
        </p>
      </div>
    </header>
  )
}
