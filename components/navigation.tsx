'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'
import { ContactModal } from './contact-modal'

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [contactModalOpen, setContactModalOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-background/80 backdrop-blur-lg border-b border-border' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary/20 border-2 border-primary rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-xl">T</span>
              </div>
              <span className="text-xl font-bold text-foreground">TechOps</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-muted-foreground hover:text-primary transition-colors">
                서비스
              </a>
              <a href="#features" className="text-muted-foreground hover:text-primary transition-colors">
                특징
              </a>
              <a href="#stats" className="text-muted-foreground hover:text-primary transition-colors">
                성과
              </a>
              <Button 
                onClick={() => setContactModalOpen(true)}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                문의하기
              </Button>
            </div>

            <button
              className="md:hidden text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-card border-t border-border">
            <div className="px-4 py-4 space-y-3">
              <a href="#services" className="block text-muted-foreground hover:text-primary transition-colors">
                서비스
              </a>
              <a href="#features" className="block text-muted-foreground hover:text-primary transition-colors">
                특징
              </a>
              <a href="#stats" className="block text-muted-foreground hover:text-primary transition-colors">
                성과
              </a>
              <Button 
                onClick={() => setContactModalOpen(true)}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                문의하기
              </Button>
            </div>
          </div>
        )}
      </nav>

      <ContactModal isOpen={contactModalOpen} onClose={() => setContactModalOpen(false)} />
    </>
  )
}
