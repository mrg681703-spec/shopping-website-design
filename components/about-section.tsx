export function AboutSection() {
  const values = [
    {
      number: "01",
      title: "지속 가능한 패션",
      description: "환경을 생각하는 지속 가능한 소재와 공정으로 미래 세대를 위한 패션을 만들어갑니다.",
    },
    {
      number: "02",
      title: "장인 정신",
      description: "숙련된 장인들의 손끝에서 탄생하는 정교한 디테일과 완벽한 마감을 추구합니다.",
    },
    {
      number: "03",
      title: "혁신적 디자인",
      description: "전통과 현대를 아우르는 혁신적인 디자인으로 새로운 패션의 기준을 제시합니다.",
    },
  ]

  return (
    <section id="about" className="py-24 lg:py-32 bg-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">우리의 철학</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-foreground leading-tight text-balance">
            시대를 초월한 스타일,
            <br />
            지속 가능한 가치
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl text-pretty">
            MAISON은 2010년 설립 이래 지속 가능한 패션과 시대를 초월하는 디자인을 추구해 왔습니다. 
            우리는 단순한 의류 브랜드가 아닌, 당신의 라이프스타일 파트너가 되고자 합니다.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((value) => (
            <div
              key={value.number}
              className="group p-8 border border-border rounded-lg hover:border-accent/50 transition-colors bg-background"
            >
              <span className="text-4xl font-serif font-light text-accent">{value.number}</span>
              <h3 className="mt-6 text-xl font-semibold text-foreground">{value.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
