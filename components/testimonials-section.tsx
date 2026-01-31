"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    quote: "MAISON의 코트는 정말 특별합니다. 착용감도 좋고 디자인도 세련되어서 어디를 가든 칭찬을 받아요.",
    author: "최진용",
    role: "패션 블로거",
  },
  {
    quote: "지속 가능한 패션을 추구하면서도 품질과 스타일을 포기하지 않는 브랜드. 앞으로도 계속 애용할 예정입니다.",
    author: "이서준",
    role: "디자이너",
  },
  {
    quote: "고급스러운 소재와 완벽한 마감. 가격 대비 품질이 정말 뛰어납니다. 강력 추천해요!",
    author: "박민아",
    role: "스타일리스트",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const prev = () => {
    setCurrentIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1))
  }

  const next = () => {
    setCurrentIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1))
  }

  return (
    <section className="py-24 lg:py-32 bg-secondary">
      <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">고객 후기</span>
        <Quote className="h-10 w-10 mx-auto mt-8 text-accent" />
        
        <div className="mt-8 min-h-[200px]">
          <blockquote className="text-2xl md:text-3xl font-serif text-foreground leading-relaxed text-balance">
            &ldquo;{testimonials[currentIndex].quote}&rdquo;
          </blockquote>
          <div className="mt-8">
            <div className="font-semibold text-foreground text-2xl md:text-3xl">{testimonials[currentIndex].author}</div>
            <div className="text-sm text-muted-foreground">{testimonials[currentIndex].role}</div>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-center gap-4">
          <Button variant="outline" size="icon" onClick={prev} className="rounded-full bg-transparent">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === currentIndex ? "bg-accent" : "bg-border"
                }`}
              />
            ))}
          </div>
          <Button variant="outline" size="icon" onClick={next} className="rounded-full bg-transparent">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
