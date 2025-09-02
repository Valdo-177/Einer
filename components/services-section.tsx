"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { TrendingUp, Users, Target, BarChart3, Lightbulb, Settings } from "lucide-react"

const services = [
  {
    icon: TrendingUp,
    title: "Gestión Financiera Estratégica",
    description:
      "Análisis financiero profundo, proyecciones de crecimiento y optimización de recursos para maximizar la rentabilidad empresarial.",
  },
  {
    icon: Users,
    title: "Desarrollo Organizacional",
    description:
      "Implementación de estructuras organizacionales eficientes y procesos que impulsen el crecimiento sostenible de tu empresa.",
  },
  {
    icon: Target,
    title: "Gestión del Cambio",
    description:
      "Acompañamiento especializado en procesos de transformación empresarial, asegurando transiciones exitosas y adaptación al mercado.",
  },
  {
    icon: BarChart3,
    title: "Consultoría en Metodologías Ágiles",
    description:
      "Implementación de frameworks ágiles como Scrum para optimizar la productividad y entrega de proyectos en tu organización.",
  },
  {
    icon: Lightbulb,
    title: "Estrategia de Crecimiento",
    description:
      "Desarrollo de planes estratégicos personalizados para startups y empresas en expansión, enfocados en resultados medibles.",
  },
  {
    icon: Settings,
    title: "Optimización de Procesos",
    description:
      "Análisis y mejora de procesos operativos para aumentar la eficiencia, reducir costos y mejorar la experiencia del cliente.",
  },
]

export function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Servicios Especializados</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Soluciones integrales para el crecimiento y optimización de tu empresa, respaldadas por años de experiencia
            en el sector financiero y consultoría empresarial.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="transition-shadow duration-300 border-none bg-transparent shadow-none">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
