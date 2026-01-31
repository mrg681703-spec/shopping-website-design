import Link from "next/link"
import { Instagram, Facebook, Youtube } from "lucide-react"

const footerLinks = {
  shop: {
    title: "쇼핑하기",
    links: [
      { name: "신상품", href: "#" },
      { name: "아우터", href: "#" },
      { name: "니트웨어", href: "#" },
      { name: "액세서리", href: "#" },
      { name: "세일", href: "#" },
    ],
  },
  company: {
    title: "회사 정보",
    links: [
      { name: "브랜드 소개", href: "#" },
      { name: "오프라인 매장", href: "#" },
      { name: "채용 정보", href: "#" },
      { name: "보도자료", href: "#" },
    ],
  },
  support: {
    title: "고객 지원",
    links: [
      { name: "자주 묻는 질문", href: "#" },
      { name: "배송 안내", href: "#" },
      { name: "교환 및 반품", href: "#" },
      { name: "문의하기", href: "#" },
    ],
  },
}

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-serif text-2xl font-semibold tracking-[0.2em]">
              MAISON
            </Link>
            <p className="mt-4 text-sm text-primary-foreground/70 leading-relaxed">
              세련된 디자인과 지속 가능한 패션으로 당신의 스타일을 완성합니다.
            </p>
            <div className="mt-6 flex gap-4">
              <Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Links */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider">{section.title}</h3>
              <ul className="mt-4 space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/50">
            © 2025 MAISON. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-primary-foreground/50">
            <Link href="#" className="hover:text-primary-foreground/70 transition-colors">이용약관</Link>
            <Link href="#" className="hover:text-primary-foreground/70 transition-colors">개인정보처리방침</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
