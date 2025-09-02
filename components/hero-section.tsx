"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Mail, Linkedin } from "lucide-react"
import { motion } from "framer-motion"
import { LineShadowText } from "@/components/line-shadow-text"
import { ShimmerButton } from "@/components/shimmer-button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" id="home">
      {/* Background Image - Desktop */}
      <div className="absolute inset-0 hidden md:block">
        <img
          src="/einer-hero-desktop.png"
          alt="Einer Fritz Pizarro - CFO at FOMO"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
      </div>

      {/* Background Image - Mobile */}
      <div className="absolute inset-0 md:hidden">
        <img
          src="/einer-hero-mobile.png"
          alt="Einer Fritz Pizarro - CFO at FOMO"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/70 to-background/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="text-primary text-sm font-medium">CFO</span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <LineShadowText shadowColor="#F95F2E" className="text-foreground">
              EINER FRITZ PIZARRO
            </LineShadowText>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl text-pretty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Especializado En Desarrollo Organizacional Y Gestión Del Cambio Para Empresas En Crecimiento.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <ShimmerButton
              shimmerColor="#F95F2E"
              background="rgba(249, 95, 46, 1)"
              className="px-8 py-3 text-lg font-medium text-white hover:scale-105 transition-transform duration-300"
            >
              <span className="flex items-center gap-2">
                Consultoría Gratuita
                <ArrowRight className="w-4 h-4" />
              </span>
            </ShimmerButton>

            <div className="flex gap-3 justify-between">
              <button
                className="border hover:bg-[#F95F2E] bg-[#F95F2E]/10 border-[#F95F2E] text-[#F95F2E] hover:text-white flex items-center justify-center sm:w-14 w-full sm:h-full h-[52px] rounded-full p-0"
              >
                <Mail className="w-5 h-5" />
              </button>
              <button
                className="border hover:bg-[#F95F2E] bg-[#F95F2E]/10 border-[#F95F2E] text-[#F95F2E] hover:text-white flex items-center justify-center sm:w-14 w-full sm:h-full h-[52px] rounded-full p-0"
              >
                <Linkedin className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}
