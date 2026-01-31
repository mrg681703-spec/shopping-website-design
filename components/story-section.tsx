import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function StorySection() {
  return (
    <section id="story" className="py-24 lg:py-32 bg-foreground text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60">브랜드 스토리</span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl font-medium tracking-tight leading-tight text-balance">
              패션의 새로운 기준을 만들어가는 여정
            </h2>
            <p className="mt-6 text-lg text-primary-foreground/80 leading-relaxed text-pretty">
              2010년 서울에서 시작된 MAISON은 &quot;지속 가능한 럭셔리&quot;라는 비전 아래 성장해 왔습니다. 
              우리는 환경을 생각하면서도 세련된 디자인과 뛰어난 품질을 포기하지 않습니다.
            </p>
            <p className="mt-4 text-lg text-primary-foreground/80 leading-relaxed text-pretty">
              현재 전국 15개 매장과 글로벌 온라인 스토어를 통해 전 세계 패션 애호가들에게 
              특별한 경험을 선사하고 있습니다.
            </p>
            <div className="mt-8">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 bg-transparent"
              >
                자세히 알아보기
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/5] rounded-lg bg-primary-foreground/10 overflow-hidden">
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ 
                  backgroundImage: 'url(/story-image.jpg)',
                  backgroundColor: 'rgb(60 55 50)'
                }}
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground p-6 rounded-lg">
              <div className="text-4xl font-serif font-semibold">15+</div>
              <div className="text-sm mt-1">년의 경험</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
