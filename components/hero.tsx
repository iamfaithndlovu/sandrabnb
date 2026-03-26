import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-16 min-h-screen flex items-center bg-background"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 md:py-28">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          {/* Text */}
          <div className="flex-1 text-center md:text-left">
            <span className="inline-block bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
              Professional Cleaning &amp; Laundry
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground font-serif leading-tight text-balance mb-6">
              A Clean Home Is a{" "}
              <span className="text-primary">Happy Home</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-lg mx-auto md:mx-0 mb-8">
              Sandra BnB delivers spotless results every time — from home and office cleaning to laundry care and beautiful home décor.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link
                href="https://docs.google.com/forms/d/e/1FAIpQLSf-txF93qEVPHoAh2I_ggA7G3_xa3LqWwHRp08BvUroYSQ83w/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold px-7 py-3.5 rounded-full hover:opacity-90 transition-opacity text-sm"
              >
                Book a Service <ArrowRight size={16} />
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center gap-2 border border-primary text-primary font-semibold px-7 py-3.5 rounded-full hover:bg-accent transition-colors text-sm"
              >
                View Services
              </Link>
            </div>
          </div>

          {/* Logo illustration */}
          <div className="flex-shrink-0 flex items-center justify-center">
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 bg-accent rounded-3xl flex items-center justify-center shadow-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo%20transparent-OPwjD2cWD22j9F2HC6tzZTUvC6FQMS.png"
                alt="Sandra BnB"
                width={220}
                height={220}
                className="object-contain p-6"
              />
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "500+", label: "Happy Clients" },
            { value: "4", label: "Core Services" },
            { value: "Same-Day", label: "Laundry Available" },
            { value: "100%", label: "Satisfaction" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-card border border-border rounded-2xl p-5 text-center"
            >
              <p className="text-2xl font-bold text-primary font-serif">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
