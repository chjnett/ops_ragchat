'use client'

import { useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowRight, Mail } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import { ContactModal } from './contact-modal'

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isVisible = useScrollAnimation(sectionRef, 0.2)
  const [contactModalOpen, setContactModalOpen] = useState(false)

  return (
    <>
      <section ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />
        
        <div className={`relative z-10 max-w-4xl mx-auto text-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
            지금 바로 <span className="text-primary glow-text">시작하세요</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-balance leading-relaxed">
            전문가와 상담하고 귀사에 최적화된 솔루션을 만나보세요
          </p>

          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}>
            <Button 
              size="lg" 
              onClick={() => setContactModalOpen(true)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 animate-glow"
            >
              <Mail className="mr-2 w-5 h-5" />
              무료 상담 신청
            </Button>
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
              포트폴리오 보기
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>

          <div className={`mt-16 pt-16 border-t border-border transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-muted-foreground">
              <div>
                <h4 className="text-foreground font-semibold mb-2">회사 소개</h4>
                <p>고도화된 기술로 기업의 성장을 돕는 TechOps Solutions</p>
              </div>
              <div>
                <h4 className="text-foreground font-semibold mb-2">연락처</h4>
                <p>contact@techops.com</p>
                <p>010-2853-1614</p>
              </div>
              <div>
                <h4 className="text-foreground font-semibold mb-2">주소</h4>
                <p>서울특별시 강남구</p>
                <p>테헤란로 123</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactModal isOpen={contactModalOpen} onClose={() => setContactModalOpen(false)} />
    </>
  )
}
