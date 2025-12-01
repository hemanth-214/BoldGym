import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { StickyCTA } from "@/components/sticky-cta"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-secondary to-background">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-4 text-white">
            Get in <span className="text-primary">Touch</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Reach out today!
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-black mb-8 text-white">Send us a Message</h2>
              <form className="space-y-6">
                <div>
                  <label className="block text-foreground font-medium mb-2">Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-foreground font-medium mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-foreground font-medium mb-2">Message</label>
                  <textarea
                    rows={5}
                    placeholder="Tell us what you'd like to know..."
                    className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  />
                </div>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Send Message</Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <h2 className="text-3xl font-black mb-8 text-white">Contact Information</h2>

              <div className="bg-gradient-to-br from-card to-secondary border border-border rounded-xl p-8">
                <div className="flex gap-4 mb-8">
                  <div className="flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">Phone</h3>
                    <p className="text-gray-400">(555) 123-4567</p>
                  </div>
                </div>

                <div className="flex gap-4 mb-8">
                  <div className="flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">Email</h3>
                    <p className="text-gray-400">hello@boldgym.com</p>
                  </div>
                </div>

                <div className="flex gap-4 mb-8">
                  <div className="flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">Location</h3>
                    <p className="text-gray-400">
                      123 Fitness Ave
                      <br />
                      Athletic City, AC 12345
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">Hours</h3>
                    <p className="text-gray-400">
                      Mon-Fri: 5AM - 11PM
                      <br />
                      Sat: 6AM - 10PM
                      <br />
                      Sun: 7AM - 9PM
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Box */}
              <div className="bg-gradient-to-r from-primary to-primary/80 rounded-xl p-8 text-center">
                <h3 className="text-2xl font-bold text-primary-foreground mb-3">Ready to Start?</h3>
                <p className="text-primary-foreground/90 mb-4">Book your free trial today and experience BoldGym</p>
                <Button className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                  Book Free Trial
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-12 bg-secondary">
        <div className="max-w-6xl mx-auto px-4">
          <img
            src="/gym-location-map-storefront.jpg"
            alt="BoldGym location"
            className="w-full h-96 object-cover rounded-xl"
          />
        </div>
      </section>

      <Footer />
      <StickyCTA />
    </div>
  )
}
