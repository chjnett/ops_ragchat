'use client'

import { useEffect, useRef } from 'react'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

const partners = [
  { name: 'Samsung', logo: '/images/partners/samsung-logo.jpg' },
  { name: 'SK Hynix', logo: '/images/partners/sk-hynix-logo.jpg' },
  { name: 'LG', logo: '/images/partners/lg-logo.jpg' },
  { name: 'Hyundai', logo: '/images/partners/hyundai-logo.jpg' },
  { name: 'Naver', logo: '/images/partners/naver-logo.jpg' },
  { name: 'Kakao', logo: '/images/partners/kakao-logo.jpg' },
]

const techStack = [
  { name: 'Docker', logo: '/images/tech/docker-logo.jpg' },
  { name: 'Kubernetes', logo: '/images/tech/kubernetes-logo.jpg' },
  { name: 'AWS', logo: '/images/tech/aws-logo.jpg' },
  { name: 'Google Cloud', logo: '/images/partners/google-cloud-logo.png' },
  { name: 'Microsoft Azure', logo: '/images/tech/azure-logo.jpg' },
  { name: 'Terraform', logo: '/images/tech/terraform-logo.jpg' },
  { name: 'Jenkins', logo: '/images/tech/jenkins-logo.jpg' },
  { name: 'GitLab', logo: '/images/tech/gitlab-logo.jpg' },
]

export function PartnersSection() {
  const scrollRef1 = useRef<HTMLDivElement>(null)
  const scrollRef2 = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const isVisible = useScrollAnimation(sectionRef, 0.2)

  useEffect(() => {
    const scroll1 = scrollRef1.current
    const scroll2 = scrollRef2.current

    if (!scroll1 || !scroll2) return

    let animationId: number
    let position1 = 0
    let position2 = 0

    const animate = () => {
      // First row: left to right (partners)
      position1 += 0.5
      if (scroll1.children[0]) {
        const firstChild = scroll1.children[0] as HTMLElement
        if (position1 >= firstChild.offsetWidth) {
          position1 = 0
          scroll1.appendChild(firstChild)
        }
      }
      scroll1.style.transform = `translateX(-${position1}px)`

      // Second row: right to left (tech stack - cross direction)
      position2 += 0.5
      if (scroll2.children[0]) {
        const firstChild = scroll2.children[0] as HTMLElement
        if (position2 >= firstChild.offsetWidth) {
          position2 = 0
          scroll2.appendChild(firstChild)
        }
      }
      scroll2.style.transform = `translateX(-${position2}px)`

      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <section ref={sectionRef} className={`relative py-20 overflow-hidden border-y border-cyan-500/20 transition-all duration-700 ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
    }`}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />
      
      <div className={`container mx-auto px-4 mb-12 transition-all duration-700 delay-100 ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
      }`}>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          <span className="text-cyan-400">협력사</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-2">
          세계적인 기업들과 함께합니다
        </p>
      </div>

      {/* First row - Partners (Left to Right) */}
      <div className="relative mb-16 overflow-hidden">
        <div
          ref={scrollRef1}
          className="flex gap-12 items-center whitespace-nowrap"
          style={{ width: 'fit-content' }}
        >
          {[...partners, ...partners, ...partners].map((partner, index) => (
            <div
              key={`partner-${index}`}
              className="flex-shrink-0 w-40 h-20 flex items-center justify-center bg-black/50 border border-cyan-500/20 rounded-lg backdrop-blur-sm hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all duration-300"
            >
              <img
                src={partner.logo || "/placeholder.svg"}
                alt={partner.name}
                className="max-w-[120px] max-h-[50px] object-contain opacity-70 hover:opacity-100 transition-opacity filter brightness-0 invert"
              />
            </div>
          ))}
        </div>
      </div>

      <div className={`container mx-auto px-4 mb-12 transition-all duration-700 delay-200 ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
      }`}>
        <h3 className="text-2xl md:text-3xl font-bold text-center mb-2">
          <span className="text-cyan-400">사용 기술</span>
        </h3>
        <p className="text-gray-400 text-center max-w-2xl mx-auto">
          최신 기술 스택으로 혁신을 이끕니다
        </p>
      </div>

      {/* Second row - Tech Stack (Right to Left - Cross direction) */}
      <div className="relative overflow-hidden">
        <div
          ref={scrollRef2}
          className="flex gap-12 items-center whitespace-nowrap"
          style={{ 
            width: 'fit-content',
            direction: 'rtl'
          }}
        >
          {[...techStack, ...techStack, ...techStack].reverse().map((tech, index) => (
            <div
              key={`tech-${index}`}
              className="flex-shrink-0 w-40 h-20 flex items-center justify-center bg-black/50 border border-cyan-500/20 rounded-lg backdrop-blur-sm hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all duration-300"
              style={{ direction: 'ltr' }}
            >
              <img
                src={tech.logo || "/placeholder.svg"}
                alt={tech.name}
                className="max-w-[120px] max-h-[50px] object-contain opacity-70 hover:opacity-100 transition-opacity filter brightness-0 invert"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Gradient overlays for smooth fade effect */}
      <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-black to-transparent pointer-events-none z-10" />
      <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-black to-transparent pointer-events-none z-10" />
    </section>
  )
}
