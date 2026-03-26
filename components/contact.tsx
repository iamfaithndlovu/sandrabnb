import Link from "next/link"
import { MessageCircle, Mail, CalendarCheck } from "lucide-react"

const contactOptions = [
  {
    icon: MessageCircle,
    label: "WhatsApp Us",
    value: "+27 73 809 0301",
    href: "https://wa.me/27738090301",
    cta: "Chat on WhatsApp",
    highlight: true,
  },
  {
    icon: Mail,
    label: "Send an Email",
    value: "ndlovusandra2212@gmail.com",
    href: "mailto:ndlovusandra2212@gmail.com",
    cta: "Send Email",
    highlight: false,
  },
  {
    icon: CalendarCheck,
    label: "Book a Service",
    value: "Fill in our quick booking form",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSf-txF93qEVPHoAh2I_ggA7G3_xa3LqWwHRp08BvUroYSQ83w/viewform",
    cta: "Book Now",
    highlight: false,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-secondary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground font-serif text-balance">
            Ready to Book?
          </h2>
          <p className="text-muted-foreground mt-4 max-w-md mx-auto leading-relaxed">
            Reach out via WhatsApp, email, or our online booking form. We&apos;d love to hear from you!
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {contactOptions.map((option) => {
            const Icon = option.icon
            return (
              <div
                key={option.label}
                className={`rounded-2xl p-7 flex flex-col items-center text-center gap-4 border transition-shadow hover:shadow-md ${
                  option.highlight
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-card-foreground border-border"
                }`}
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                    option.highlight ? "bg-primary-foreground/20" : "bg-accent"
                  }`}
                >
                  <Icon
                    size={26}
                    className={option.highlight ? "text-primary-foreground" : "text-primary"}
                  />
                </div>
                <div>
                  <p
                    className={`font-semibold text-base ${
                      option.highlight ? "text-primary-foreground" : "text-foreground"
                    }`}
                  >
                    {option.label}
                  </p>
                  <p
                    className={`text-sm mt-1 break-all ${
                      option.highlight ? "text-primary-foreground/80" : "text-muted-foreground"
                    }`}
                  >
                    {option.value}
                  </p>
                </div>
                <Link
                  href={option.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-auto inline-block w-full py-2.5 rounded-full text-sm font-semibold transition-opacity hover:opacity-85 ${
                    option.highlight
                      ? "bg-primary-foreground text-primary"
                      : "bg-primary text-primary-foreground"
                  }`}
                >
                  {option.cta}
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
