'use client'

import { useEffect, useRef, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Cloud, Cpu, Zap, Database, Network, Bot } from 'lucide-react'

const services = [
  {
    icon: Cloud,
    title: 'Cloud Infrastructure',
    description: '멀티 클라우드 환경에서 최적화된 인프라 구축 및 관리',
    gradient: 'from-cyan-500/20 to-blue-500/20',
  },
  {
    icon: Cpu,
    title: 'AI Ops',
    description: 'AI 기반 자동화로 운영 효율성 극대화 및 장애 예측',
    gradient: 'from-blue-500/20 to-purple-500/20',
  },
  {
    icon: Zap,
    title: 'DevOps Automation',
    description: 'CI/CD 파이프라인 구축으로 배포 주기 단축',
    gradient: 'from-cyan-500/20 to-teal-500/20',
  },
  {
    icon: Database,
    title: 'ML Ops Platform',
    description: '머신러닝 모델의 개발, 배포, 모니터링 자동화',
    gradient: 'from-teal-500/20 to-emerald-500/20',
  },
  {
    icon: Network,
    title: 'RAG Systems',
    description: '검색 증강 생성으로 정확도 높은 AI 솔루션 구현',
    gradient: 'from-purple-500/20 to-pink-500/20',
  },
  {
    icon: Bot,
    title: 'Intelligent Monitoring',
    description: '실시간 모니터링 및 인텔리전트 알림 시스템',
    gradient: 'from-pink-500/20 to-cyan-500/20',
  },
]

export function ServicesSection() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            services.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => [...prev, index])
              }, index * 100)
            })
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
            포괄적인 <span className="text-primary">기술 솔루션</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            기업의 모든 단계에서 필요한 최첨단 기술 서비스를 제공합니다
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className={`p-6 bg-card border-border hover:border-primary/50 transition-all duration-500 hover:scale-105 ${
                  visibleCards.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4 animate-float`}>
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
