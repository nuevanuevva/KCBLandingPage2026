import Link from "next/link"
import { Instagram, MessageCircle } from "lucide-react"

const footerLinks = {
  servicios: [
    { name: "Masajes Corporales", href: "#servicios" },
    { name: "Limpieza Facial", href: "#servicios" },
    { name: "Ácido Hialurónico", href: "#servicios" },
    { name: "Botox", href: "#servicios" },
  ],
  tratamientos: [
    { name: "Dermapen", href: "#servicios" },
    { name: "PRP", href: "#servicios" },
    { name: "Maquillaje Permanente", href: "#servicios" },
    { name: "Postoperatorio", href: "#servicios" },
  ],
  legal: [
    { name: "Política de Privacidad", href: "#" },
    { name: "Términos y Condiciones", href: "#" },
    { name: "Libro de Reclamaciones", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="inline-block">
              <span className="font-serif text-3xl font-semibold">Judith</span>
            </Link>
            <p className="mt-4 text-background/70 text-sm leading-relaxed">
              Centro de Estética dedicado a realzar tu belleza natural con 
              tratamientos de vanguardia y atención personalizada.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-background mb-4">Servicios</h4>
            <ul className="space-y-3">
              {footerLinks.servicios.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-background mb-4">Tratamientos</h4>
            <ul className="space-y-3">
              {footerLinks.tratamientos.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-background mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-background/20">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-center sm:text-left text-sm text-background/60">
              © {new Date().getFullYear()} Judith Centro de Estética. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="https://www.instagram.com/judithcentroestetica/?hl=es" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/70 hover:text-background transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://wa.me/51948296112" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/70 hover:text-background transition-colors"
                aria-label="WhatsApp"
                title="+51 948 296 112"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
