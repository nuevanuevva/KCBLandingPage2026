import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-background" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-6">
            Centro de Estética Premium
          </p>
          
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold text-foreground leading-tight text-balance">
            Tu belleza,
            <br />
            nuestra pasión
          </h1>
          
          <p className="mt-8 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            Descubre tratamientos personalizados que realzan tu belleza natural. 
            Expertos en rejuvenecimiento facial, tratamientos corporales y 
            bienestar integral.
          </p>
          
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="gap-2 px-8">
              <span>Reservar Cita</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="#servicios">Conocer Servicios</Link>
            </Button>
          </div>
        </div>
        
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: "10+", label: "Años de experiencia" },
            { number: "5000+", label: "Clientes satisfechas" },
            { number: "15+", label: "Tratamientos" },
            { number: "100%", label: "Compromiso" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-3xl sm:text-4xl font-semibold text-primary">{stat.number}</p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
