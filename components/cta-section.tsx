import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function CTASection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight text-foreground text-balance">
            특별한 소식을 가장 먼저 받아보세요
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed text-pretty">
            뉴스레터를 구독하시면 신상품 출시, 특별 할인, 스타일 팁 등 다양한 소식을 가장 먼저 받아보실 수 있습니다.
          </p>
          <form className="mt-8 flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="이메일 주소를 입력하세요"
              className="flex-1 h-12"
            />
            <Button type="submit" size="lg" className="h-12 px-8">
              구독하기
            </Button>
          </form>
          <p className="mt-4 text-xs text-muted-foreground">
            구독 신청 시 개인정보처리방침에 동의하는 것으로 간주됩니다.
          </p>
        </div>
      </div>
    </section>
  )
}
