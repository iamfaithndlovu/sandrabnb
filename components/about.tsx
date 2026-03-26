import Image from "next/image"
import { CheckCircle2 } from "lucide-react"

const highlights = [
  "Professional & experienced team",
  "Eco-friendly cleaning products",
  "Flexible scheduling to suit you",
  "Trusted by hundreds of clients",
  "Affordable, transparent pricing",
  "Same-day laundry available",
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          {/* Illustration */}
          <div className="flex-shrink-0 flex items-center justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 bg-accent rounded-3xl flex items-center justify-center shadow-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo%20transparent-OPwjD2cWD22j9F2HC6tzZTUvC6FQMS.png"
                alt="Sandra BnB — About Us"
                width={240}
                height={240}
                className="object-contain p-8"
              />
            </div>
          </div>

          {/* Text */}
          <div className="flex-1">
            <span className="inline-block bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground font-serif text-balance mb-5">
              Cleanliness You Can Count On
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Sandra BnB is a trusted cleaning and laundry service based in South Africa. We take pride in delivering premium, reliable services that leave every space fresh, sanitized, and beautifully presented.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Whether it&apos;s a deep home clean, office maintenance, a full load of laundry, or adding a personal touch of décor — we handle it all with care and professionalism.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-foreground">
                  <CheckCircle2 size={18} className="text-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
