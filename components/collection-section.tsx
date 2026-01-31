import { ArrowRight } from "lucide-react"
import Link from "next/link"

const collections = [
  {
    name: "아우터 컬렉션",
    description: "세련된 실루엣의 코트와 재킷",
    productCount: "24 제품",
    image: "/collection-outerwear.jpg",
  },
  {
    name: "니트웨어",
    description: "부드러운 촉감의 캐시미어 니트",
    productCount: "18 제품",
    image: "/collection-knitwear.jpg",
  },
  {
    name: "액세서리",
    description: "스타일을 완성하는 디테일",
    productCount: "32 제품",
    image: "/collection-accessories.jpg",
  },
]

export function CollectionSection() {
  return (
    <section id="collection" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">컬렉션</span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl font-medium tracking-tight text-foreground text-balance">
              당신을 위한 컬렉션
            </h2>
          </div>
          <Link 
            href="#" 
            className="text-sm font-medium text-foreground hover:text-accent transition-colors flex items-center gap-2 group"
          >
            전체 컬렉션 보기
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((collection) => (
            <Link
              key={collection.name}
              href="#"
              className="group relative aspect-[3/4] overflow-hidden rounded-lg bg-muted"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ 
                  backgroundImage: `url(${collection.image})`,
                  backgroundColor: 'rgb(200 195 190)'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                <span className="text-xs uppercase tracking-[0.15em] opacity-80">{collection.productCount}</span>
                <h3 className="mt-2 text-2xl font-serif font-medium">{collection.name}</h3>
                <p className="mt-1 text-sm opacity-80">{collection.description}</p>
                <div className="mt-4 flex items-center gap-2 text-sm font-medium">
                  쇼핑하기
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
