import Image from "next/image"

const services = [
  {
    title: "Masajes",
    titleAccent: "Corporales",
    description: "Especializados en celulitis, flacidez, tonificación de glúteos, brazos y piernas. Técnicas profesionales de masaje para relajación profunda, drenaje linfático y reducción de tensiones musculares.",
    image: "/images/tratamiento-1-masajes.png",
  },
  {
    title: "Limpieza",
    titleAccent: "Facial Profunda",
    description: "Elimina el exceso de grasa, la suciedad, las células muertas y otras impurezas de la piel del rostro para mantenerla sana y radiante.",
    image: "/images/tratamiento-2-limpieza-facial.png",
  },
  {
    title: "Ácido Hialurónico",
    titleAccent: "& Botox",
    description: "Ácido Hialurónico con duración de 4 a 6 meses, disminuye arrugas estáticas y gravitacionales, ideal para armonización y contorno facial. Botox con duración de 8 a 14 meses, para arrugas dinámicas y previene nuevas líneas de expresión.",
    image: "/images/tratamiento-3-hialuronico-botox.png",
  },
  {
    title: "Exosomas con",
    titleAccent: "Dermapen",
    description: "Para potenciar la regeneración celular, la producción de colágeno y la reparación de la piel. Aporta firmeza, hidratación y luminosidad a la piel.",
    image: "/images/tratamiento-4-exosomas.png",
  },
  {
    title: "Plasma Rico en",
    titleAccent: "Plaquetas (PRP)",
    description: "Tratamiento 100% natural que estimula la regeneración celular, mejora la firmeza y luminosidad de la piel, reduce cicatrices y marcas de acné. Incluye aplicación de Vitamina C.",
    image: "/images/tratamiento-5-prp.png",
  },
  {
    title: "Maquillaje",
    titleAccent: "Permanente",
    description: "Procedimiento estético de inserción de pigmentos en las capas superficiales de la piel para realzar cejas, labios y ojos. Resultados duraderos, realza tu belleza natural y ahorra tiempo en tu rutina diaria.",
    image: "/images/tratamiento-6-maquillaje.png",
  },
  {
    title: "Peeling para",
    titleAccent: "Cuello y Escote",
    description: "Renovación celular especializada para estas zonas delicadas, mejorando textura, tono y luminosidad. Ideal a partir de los 30 años como tratamiento preventivo o correctivo.",
    image: null,
  },
  {
    title: "Paquete",
    titleAccent: "Postoperatorio",
    description: "10 sesiones personalizadas de recuperación post-cirugía para optimizar resultados y acelerar la sanación. Incluye drenaje linfático, ultrasonido y masajes reductivos.",
    image: null,
  },
]

export function Services() {
  return (
    <section id="servicios" className="py-24 sm:py-32 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">
            Nuestros Servicios
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-foreground text-balance">
            Tratamientos especializados para tu bienestar
          </h2>
          <p className="mt-6 text-lg text-muted-foreground text-pretty">
            Ofrecemos una amplia gama de tratamientos estéticos realizados por 
            profesionales certificados con los más altos estándares de calidad.
          </p>
        </div>

        <div className="space-y-16 lg:space-y-24">
          {services.map((service, index) => (
            <div 
              key={service.title} 
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-16`}
            >
              {/* Text Content */}
              <div className="flex-1 max-w-xl">
                <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground leading-tight mb-6">
                  {service.title}{" "}
                  <span className="text-primary italic">{service.titleAccent}</span>
                </h3>
                <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Image */}
              <div className="flex-1 w-full max-w-md lg:max-w-lg">
                <div className="relative">
                  {/* Decorative frame */}
                  <div className="absolute inset-0 border border-primary/20 translate-x-4 translate-y-4 rounded-sm" />
                  
                  <div className="relative aspect-[4/3] bg-secondary overflow-hidden rounded-sm">
                    {service.image ? (
                      <Image
                        src={service.image}
                        alt={`${service.title} ${service.titleAccent}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary to-muted">
                        <div className="text-center p-8">
                          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="font-serif text-3xl font-semibold text-primary">J</span>
                          </div>
                          <p className="text-sm text-muted-foreground">Imagen próximamente</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
