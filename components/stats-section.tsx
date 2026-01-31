const stats = [
  { value: "150K+", label: "고객" },
  { value: "15", label: "전국 매장" },
  { value: "500+", label: "제품 라인" },
  { value: "98%", label: "고객 만족도" },
]

export function StatsSection() {
  return (
    <section className="py-16 lg:py-20 border-y border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl font-serif font-medium text-foreground">{stat.value}</div>
              <div className="mt-2 text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
