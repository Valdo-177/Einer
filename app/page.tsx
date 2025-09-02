"use client"

import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { ContactSection } from "@/components/contact-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main>
        <HeroSection />

        <div id="about">
          <AboutSection />
        </div>

        <div id="services">
          <ServicesSection />
        </div>

        <div id="contact">
          <ContactSection />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-card/50 border-t border-border/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src="/fomo-logo.png" alt="FOMO Logo" className="w-8 h-8" />
              <div>
                <p className="font-semibold text-foreground">Einer Fritz Pizarro</p>
                <p className="text-sm text-muted-foreground">CFO at FOMO</p>
              </div>
            </div>

            <div className="text-center md:text-right">
              <p className="text-sm text-muted-foreground">
                © 2024 Einer Fritz Pizarro. Todos los derechos reservados.
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Especialista en Desarrollo Organizacional y Gestión del Cambio
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
