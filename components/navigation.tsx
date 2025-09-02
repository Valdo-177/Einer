"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

export function Navigation() {
  const [isVisible, setIsVisible] = useState(true)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      // Obtener la posición del footer
      const footer = document.querySelector("footer")
      if (!footer) return

      const footerTop = footer.getBoundingClientRect().top
      const windowHeight = window.innerHeight

      // Ocultar la navbar cuando el footer está visible en la pantalla
      if (footerTop < windowHeight) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }

      // Detectar sección activa
      const sections = ["home", "about", "services", "contact"]

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }

    return () => {
      document.body.style.overflow = "auto"
    }
  }, [isMobileMenuOpen])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMobileMenuOpen(false)
    }
  }

  const navItems = [
    { name: "Inicio", sectionId: "home" },
    { name: "Sobre Mí", sectionId: "about" },
    { name: "Servicios", sectionId: "services" },
    { name: "Contacto", sectionId: "contact" },
  ]

  if (!isVisible) return null

  return (
    <>
      <motion.div
        className="fixed bottom-8 left-0 right-0 z-50 hidden md:flex justify-center"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <div className="bg-white backdrop-blur-xl rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.3)] px-8 py-4 flex items-center space-x-8 border border-white/20 max-w-2xl w-auto">
          {navItems.map((item) => (
            <motion.button
              key={item.sectionId}
              onClick={() => scrollToSection(item.sectionId)}
              className={cn(
                "text-[#1E1A19] hover:text-primary transition-colors text-sm font-medium px-4 py-2 rounded-full",
                activeSection === item.sectionId && "text-primary bg-primary/10",
              )}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.name}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="fixed bottom-8 left-0 right-0 z-50 flex md:hidden justify-center"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <motion.button
          onClick={() => setIsMobileMenuOpen(true)}
          className="bg-white/10 backdrop-blur-md rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.3)] w-16 h-16 flex items-center justify-center border border-white/20"
          aria-label="Abrir menú"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Menu className="h-6 w-6 text-white" />
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Overlay semi-transparente */}
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            ></div>

            {/* Menú */}
            <motion.div
              className="relative z-10 mt-20 mx-auto w-[85%] max-w-md bg-white/10 backdrop-blur-md rounded-3xl overflow-hidden border border-white/20"
              initial={{ y: 50, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-col">
                {navItems.map((item) => (
                  <div key={item.sectionId} className="border-b border-white/10 last:border-b-0">
                    <motion.button
                      onClick={() => scrollToSection(item.sectionId)}
                      className={cn(
                        "w-full py-6 px-8 text-white/80 text-left text-lg font-medium hover:text-primary transition-colors",
                        activeSection === item.sectionId && "text-primary",
                      )}
                      whileHover={{ x: 10 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {item.name}
                    </motion.button>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Botón de cierre */}
            <motion.button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-white/10 backdrop-blur-md rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.3)] w-16 h-16 flex items-center justify-center border border-white/20"
              aria-label="Cerrar menú"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <X className="h-6 w-6 text-white" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
