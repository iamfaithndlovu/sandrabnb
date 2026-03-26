import Image from "next/image"

export default function Gallery() {
  return (
    <section className="py-16 bg-secondary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Our Work
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif text-balance">
            Spotless Results, Every Time
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="group relative overflow-hidden rounded-2xl shadow-md aspect-[4/3]">
            <Image
              src="/images/cleaning-service.jpg"
              alt="Professional home cleaning service in action"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-5">
              <p className="text-white font-semibold text-lg leading-tight">Home &amp; Office Cleaning</p>
              <p className="text-white/80 text-sm mt-1">Thorough, professional, and eco-friendly</p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl shadow-md aspect-[4/3]">
            <Image
              src="/images/laundry-service.jpg"
              alt="Neatly folded laundry — wash, fold and iron service"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-5">
              <p className="text-white font-semibold text-lg leading-tight">Laundry Services</p>
              <p className="text-white/80 text-sm mt-1">Wash, fold, iron &amp; same-day available</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
