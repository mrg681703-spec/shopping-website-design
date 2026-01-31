import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-foreground leading-[1.1] text-balance">
            스타일의 완성,
            <br />
            <span className="italic">시대를 초월한 우아함</span>
          </h1>
          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            MAISON은 세련된 디자인과 최고급 품질로 당신의 일상에 특별함을 더합니다. 
            트렌드를 넘어 당신만의 스타일을 완성하세요.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="px-8 py-6 text-base tracking-wide" asChild>
              <Link href="#collection">
                컬렉션 보기
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="px-8 py-6 text-base tracking-wide bg-transparent" asChild>
              <Link href="#story">
                브랜드 스토리
              </Link>
            </Button>
          </div>
        </div>

        {/* Side CTAs */}
        <div className="absolute bottom-12 left-6 lg:left-12 hidden md:block">
          <Link href="#story" className="group flex flex-col items-start gap-2">
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">우리의 이야기</span>
            <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors flex items-center gap-2">
              더 알아보기
              <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </div>

        <div className="absolute bottom-12 right-6 lg:right-12 hidden md:block">
          <Link href="#collection" className="group flex flex-col items-end gap-2">
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">신상품 보기</span>
            <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors flex items-center gap-2">
              쇼핑하기
              <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
