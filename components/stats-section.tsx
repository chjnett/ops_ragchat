'use client'

import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 500, suffix: '+', label: '완료 프로젝트' },
  { value: 99.9, suffix: '%', label: '서비스 가용성' },
  { value: 200, suffix: '+', label: '만족한 고객사' },
  { value: 24, suffix: '/7', label: '기술 지원' },
]

export function StatsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [counts, setCounts] = useState(stats.map(() => 0))
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    stats.forEach((stat, index) => {
      let start = 0
      const end = stat.value
      const duration = 2000
      const increment = end / (duration / 16)

      const timer = setInterval(() => {
        start += increment
        if (start >= end) {
          setCounts((prev) => {
            const newCounts = [...prev]
            newCounts[index] = end
            return newCounts
          })
          clearInterval(timer)
        } else {
          setCounts((prev) => {
            const newCounts = [...prev]
            newCounts[index] = start
            return newCounts
          })
        }
      }, 16)
    })
  }, [isVisible])

  return (
    <section id="stats" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
            숫자로 보는 <span className="text-primary">우리의 성과</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            신뢰할 수 있는 파트너로서 검증된 실적을 보유하고 있습니다
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center p-6 bg-card border border-border rounded-lg hover:border-primary/50 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${(index + 2) * 100}ms` }}
            >
              <div className="text-5xl font-bold text-primary mb-2">
                {counts[index].toFixed(stat.suffix === '%' ? 1 : 0)}
                {stat.suffix}
              </div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
