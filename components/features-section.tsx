'use client'

import { useEffect, useRef, useState } from 'react'
import { Card } from '@/components/ui/card'
import { CheckCircle } from 'lucide-react'

const features = [
  {
    title: '빠른 배포',
    description: '자동화된 CI/CD 파이프라인으로 배포 시간을 90% 단축',
    stat: '90%',
    label: '배포 시간 단축',
  },
  {
    title: '안정성 향상',
    description: 'AI 기반 모니터링으로 장애를 사전에 감지하고 예방',
    stat: '99.9%',
    label: '서비스 가용성',
  },
  {
    title: '비용 최적화',
    description: '클라우드 리소스 최적화로 인프라 비용 절감',
    stat: '40%',
    label: '비용 절감',
  },
  {
    title: '확장성',
    description: '자동 스케일링으로 트래픽 증가에 유연하게 대응',
    stat: '10x',
    label: '처리 용량',
  },
]

const benefits = [
  '24/7 실시간 모니터링 및 알림',
  '자동화된 백업 및 재해 복구',
  '보안 취약점 자동 스캔 및 패치',
  '성능 최적화 및 튜닝',
  '멀티 클라우드 환경 지원',
  '전문가 기술 지원',
]

export function FeaturesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="features" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
              더 빠르고 안정적인 <span className="text-primary">운영 환경</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              검증된 기술과 자동화 도구로 기업의 IT 인프라를 혁신합니다
            </p>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-3 transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground leading-relaxed">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <Card
                key={index}
                className={`p-6 bg-card border-border hover:border-primary/50 transition-all duration-500 hover:scale-105 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="text-4xl font-bold text-primary mb-2">{feature.stat}</div>
                <div className="text-sm text-muted-foreground mb-3">{feature.label}</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
