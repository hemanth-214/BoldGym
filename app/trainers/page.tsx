import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { StickyCTA } from "@/components/sticky-cta"
import { Star } from "lucide-react"

export default function Trainers() {
  const trainers = [
    {
      name: "Alex Rodriguez",
      specialty: "Strength & Conditioning",
      bio: "NASM certified with 10+ years experience in elite athletic training",
      image: "/male-fitness-trainer-professional.png",
    },
    {
      name: "Sarah Mitchell",
      specialty: "Group Fitness & HIIT",
      bio: "ACE certified instructor specializing in high-energy group training",
      image: "/female-fitness-trainer-energetic.jpg",
    },
    {
      name: "Marcus Johnson",
      specialty: "Bodybuilding & Nutrition",
      bio: "Professional bodybuilder and certified nutrition specialist",
      image: "/male-bodybuilder-trainer-muscular.jpg",
    },
    {
      name: "Emma Davis",
      specialty: "Recovery & Mobility",
      bio: "Certified yoga instructor and mobility specialist with 8+ years",
      image: "/female-yoga-trainer-instructor.jpg",
    },
    {
      name: "James Chen",
      specialty: "Transformation Coaching",
      bio: "Transformation specialist who has coached 500+ successful clients",
      image: "/male-coach-trainer-professional.jpg",
    },
    {
      name: "Lisa Anderson",
      specialty: "Women's Fitness",
      bio: "Empowering women through strength training and confidence building",
      image: "/female-strength-trainer-powerful.jpg",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-secondary to-background">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-4 text-white">
            Meet Our <span className="text-primary">Expert Trainers</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            50+ certified professionals dedicated to your transformation
          </p>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainers.map((trainer, idx) => (
              <div
                key={idx}
                className="group bg-gradient-to-br from-card to-secondary border border-border rounded-xl overflow-hidden hover:border-primary transition-colors"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={trainer.image || "/placeholder.svg"}
                    alt={trainer.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-1">{trainer.name}</h3>
                  <p className="text-primary font-semibold mb-3">{trainer.specialty}</p>
                  <p className="text-gray-400 text-sm mb-4">{trainer.bio}</p>

                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-4xl font-black mb-12 text-center text-white">
            Client <span className="text-primary">Testimonials</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: "John Smith",
                role: "Transformation Success",
                text: "Lost 50lbs and completely transformed my life. The trainers at BoldGym are incredible!",
              },
              {
                name: "Maria Garcia",
                role: "Strength Champion",
                text: "Broke my personal records in just 3 months. Highly recommend their strength program.",
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-gradient-to-br from-card to-background border border-border rounded-xl p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-white">{testimonial.name}</p>
                  <p className="text-sm text-primary">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <StickyCTA />
    </div>
  )
}
