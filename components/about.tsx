import { CheckCircle } from "lucide-react"
import Image from "next/image"

const features = [
  "Profesionales certificados y con amplia experiencia",
  "Equipamiento de última tecnología",
  "Productos de alta calidad y marcas reconocidas",
  "Ambiente acogedor y relajante",
  "Atención personalizada para cada cliente",
  "Protocolos de higiene y seguridad estrictos",
]

export function About() {
  return (
    <section id="nosotros" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">
              Sobre Nosotros
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-foreground text-balance">
              Dedicados a realzar tu belleza natural
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              En Judith Centro de Estética nos especializamos en tratamientos 
              que combinan la ciencia más avanzada con técnicas probadas para 
              ofrecerte resultados excepcionales.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Nuestro equipo de profesionales está comprometido con tu bienestar 
              y satisfacción. Cada tratamiento es personalizado según tus 
              necesidades específicas, garantizando una experiencia única y 
              resultados visibles.
            </p>
            
            <ul className="mt-8 space-y-4">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="relative">
            <div className="aspect-[3/4] rounded-2xl bg-secondary overflow-hidden shadow-xl">
              <Image
                src="/images/about-judith.png"
                alt="Judith Centro de Estética - Tratamientos corporales especializados en eliminación de celulitis, tonificación y escultura corporal"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary/5 rounded-2xl -z-10" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 rounded-full -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
