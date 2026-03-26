import { Home, Building2, WashingMachine, Sparkles } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Home Cleaning",
    description: "Comprehensive cleaning for your entire home.",
    features: [
      "Deep cleaning",
      "Dusting and vacuuming",
      "Kitchen and bathroom sanitization",
      "Floor mopping",
    ],
    highlight: false,
  },
  {
    icon: Building2,
    title: "Office Cleaning",
    description: "Professional cleaning services for workspaces.",
    features: [
      "Desk and surface cleaning",
      "Trash removal",
      "Restroom sanitization",
      "Floor care",
    ],
    highlight: false,
  },
  {
    icon: WashingMachine,
    title: "Laundry Services",
    description: "Complete laundry care for your garments.",
    features: [
      "Wash and fold",
      "Ironing and pressing",
      "Stain treatment",
      "Same-day service available",
    ],
    highlight: true,
  },
  {
    icon: Sparkles,
    title: "Deep Cleaning",
    description: "Thorough cleaning for special occasions.",
    features: [
      "Detailed cleaning",
      "Hard-to-reach areas",
      "Appliance cleaning",
      "Window cleaning",
    ],
    highlight: false,
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-secondary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground font-serif text-balance">
            Our Services
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto leading-relaxed">
            From everyday cleaning to deep laundry care — we&apos;ve got your home and workspace covered.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className={`rounded-2xl p-6 flex flex-col gap-4 transition-shadow hover:shadow-md border ${
                  service.highlight
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-card-foreground border-border"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    service.highlight ? "bg-primary-foreground/20" : "bg-accent"
                  }`}
                >
                  <Icon
                    size={24}
                    className={service.highlight ? "text-primary-foreground" : "text-primary"}
                  />
                </div>
                <div>
                  <h3
                    className={`font-bold text-lg font-serif ${
                      service.highlight ? "text-primary-foreground" : "text-foreground"
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p
                    className={`text-sm mt-1 leading-relaxed ${
                      service.highlight ? "text-primary-foreground/80" : "text-muted-foreground"
                    }`}
                  >
                    {service.description}
                  </p>
                </div>
                <ul className="flex flex-col gap-2 mt-auto">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm">
                      <span
                        className={`mt-0.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                          service.highlight ? "bg-primary-foreground" : "bg-primary"
                        }`}
                      />
                      <span
                        className={
                          service.highlight ? "text-primary-foreground/90" : "text-foreground"
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
