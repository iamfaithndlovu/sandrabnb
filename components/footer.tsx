import Image from "next/image"
import Link from "next/link"
import { MessageCircle, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-4 max-w-xs">
            <Link href="#home" className="flex items-center gap-2.5">
              <div className="bg-primary-foreground rounded-xl p-1.5">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo%20transparent-OPwjD2cWD22j9F2HC6tzZTUvC6FQMS.png"
                  alt="Sandra BnB Logo"
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold font-serif">Sandra BnB</span>
            </Link>
            <p className="text-primary-foreground/75 text-sm leading-relaxed">
              Professional cleaning, laundry services, and home décor — making every space shine.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <p className="font-semibold text-sm uppercase tracking-wider text-primary-foreground/70">
              Quick Links
            </p>
            {["#home", "#services", "#about", "#contact"].map((href) => (
              <Link
                key={href}
                href={href}
                className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors capitalize"
              >
                {href.replace("#", "")}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <p className="font-semibold text-sm uppercase tracking-wider text-primary-foreground/70">
              Contact
            </p>
            <Link
              href="https://wa.me/27738090301"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              <MessageCircle size={16} />
              +27 73 809 0301
            </Link>
            <Link
              href="mailto:ndlovusandra2212@gmail.com"
              className="flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors break-all"
            >
              <Mail size={16} />
              ndlovusandra2212@gmail.com
            </Link>
            <Link
              href="https://docs.google.com/forms/d/e/1FAIpQLSf-txF93qEVPHoAh2I_ggA7G3_xa3LqWwHRp08BvUroYSQ83w/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block bg-primary-foreground text-primary text-sm font-semibold px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity text-center"
            >
              Book a Service
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-primary-foreground/20 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-primary-foreground/60 text-sm">
            &copy; {new Date().getFullYear()} Sandra BnB. All rights reserved.
          </p>
          <p className="text-primary-foreground/60 text-sm">
            Made with 💓 by{" "}
            <Link
              href="https://www.0xneem.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-primary-foreground transition-colors"
            >
              0xneem.dev
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
