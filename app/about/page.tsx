import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { StickyCTA } from "@/components/sticky-cta"
import { CheckCircle } from "lucide-react"

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-secondary to-background">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-4 text-white">
            About <span className="text-primary">BoldGym</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Since 2018, we've been redefining fitness by combining cutting-edge training with genuine community
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div>
              <img
                src="/gym-interior-training-facility.jpg"
                alt="BoldGym facility"
                className="rounded-xl w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="text-4xl font-black mb-4 text-white">Our Story</h2>
              <p className="text-gray-400 mb-4 text-lg leading-relaxed">
                Founded in 2018, BoldGym started with a simple mission: revolutionize the fitness industry by combining
                world-class training with an authentic community. We believe fitness isn't just about physical
                transformation—it's about mental empowerment and personal growth.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Today, we're proud to serve over 5,000 members across our premium facilities, with 50+ certified
                trainers dedicated to your success.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="mb-20">
            <h2 className="text-4xl font-black mb-12 text-center text-white">
              Our <span className="text-primary">Values</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Excellence", description: "We set the highest standards in everything we do" },
                { title: "Community", description: "Together we rise. Your success is our mission" },
                { title: "Innovation", description: "Cutting-edge programs and training methods" },
              ].map((value, idx) => (
                <div key={idx} className="bg-gradient-to-br from-card to-secondary border border-border rounded-xl p-8">
                  <CheckCircle className="w-8 h-8 text-primary mb-3" />
                  <h3 className="text-2xl font-bold mb-2 text-white">{value.title}</h3>
                  <p className="text-gray-400">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 text-center">
            <div className="bg-gradient-to-br from-card to-secondary border border-border rounded-xl p-8">
              <p className="text-4xl font-black text-primary mb-2">5K+</p>
              <p className="text-gray-400">Active Members</p>
            </div>
            <div className="bg-gradient-to-br from-card to-secondary border border-border rounded-xl p-8">
              <p className="text-4xl font-black text-primary mb-2">50+</p>
              <p className="text-gray-400">Certified Trainers</p>
            </div>
            <div className="bg-gradient-to-br from-card to-secondary border border-border rounded-xl p-8">
              <p className="text-4xl font-black text-primary mb-2">25K+</p>
              <p className="text-gray-400">Lives Transformed</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <StickyCTA />
    </div>
  )
}
