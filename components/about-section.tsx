"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Sobre Einer Fritz</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Profesional multifacético con experiencia sólida en finanzas, consultoría de negocios y metodologías ágiles,
            especializado en el crecimiento de startups y empresas digitales.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Experience Cards */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <Card className="transition-shadow duration-300 border-none bg-transparent shadow-none">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="text-primary font-bold text-lg">CFO</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-2">Chief Financial Officer</h3>
                    <p className="text-primary font-medium mb-2">FOMO - InnoGrowth Consulting</p>
                    <p className="text-muted-foreground text-sm">
                      Gestión de finanzas y proyecciones estratégicas para la consultora y sus marcas asociadas,
                      incluyendo FOMO, Komplit, Paradixe y CoderLabs.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="transition-shadow duration-300 border-none bg-transparent shadow-none">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="text-primary font-bold text-sm">CONS</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-2">Consultor de Negocios</h3>
                    <p className="text-primary font-medium mb-2">CoderLabs</p>
                    <p className="text-muted-foreground text-sm">
                      Especialista administrativo enfocado en la gestión de proyectos y implementación de estrategias de
                      crecimiento empresarial.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Skills & Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Certificaciones</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Badge
                    variant="secondary"
                    className="bg-primary/10 text-primary border-primary/20 text-sm font-medium"
                  >
                    Agile Scrum Master
                  </Badge>
                  <span className="text-sm font-medium text-muted-foreground">Platzi</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    variant="secondary"
                    className="bg-primary/10 text-primary border-primary/20 text-sm font-medium"
                  >
                    Agile Delivery Management
                  </Badge>
                  <span className="text-sm font-medium text-muted-foreground">CoderLabs</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Formación Académica</h3>
              <Card className="transition-shadow duration-300 border-none bg-transparent p-0">
                <CardContent className="p-0">
                  <h4 className="text-lg font-semibold text-foreground mb-2">
                    Administración de Empresas y Negocios Internacionales
                  </h4>
                  <p className="text-primary font-medium mb-2">Universidad del Norte</p>
                  <p className="text-muted-foreground text-sm">
                    Formación integral que complementa la experiencia práctica con una base teórica sólida en gestión
                    empresarial y estrategias internacionales.
                  </p>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
