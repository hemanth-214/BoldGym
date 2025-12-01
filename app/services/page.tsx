import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { StickyCTA } from "@/components/sticky-cta"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Services() {
  const programs = [
    {
      title: "Strength & Conditioning",
      description: "Build real muscle and functional strength with our progressive resistance programs.",
      price: "$49/month",
      features: ["1-on-1 coaching", "Personalized plans", "Progress tracking", "Monthly assessments"],
    },
    {
      title: "Group Fitness Classes",
      description: "High-energy, community-driven classes including HIIT, yoga, spin, and more.",
      price: "$39/month",
      features: ["Unlimited classes", "Expert instructors", "Flexible scheduling", "Community vibes"],
    },
    {
      title: "Body Transformation",
      description: "Complete fitness overhaul with training, nutrition, and mental coaching.",
      price: "$99/month",
      features: ["Personal trainer", "Nutrition plans", "Lifestyle coaching", "Priority access"],
    },
    {
      title: "Recovery & Mobility",
      description: "Specialized program focusing on flexibility, injury prevention, and recovery.",
      price: "$44/month",
      features: ["Mobility sessions", "Stretching classes", "Foam rolling", "Injury prevention"],
    },
    {
      title: "Nutrition Planning",
      description: "Expert guidance on meal planning and supplementation tailored to your goals.",
      price: "$59/month",
      features: ["Custom meal plans", "Supplement guidance", "Monthly check-ins", "Recipe library"],
    },
    {
      title: "Premium Membership",
      description: "Unlimited access to everything BoldGym has to offer.",
      price: "$129/month",
      features: ["All classes", "Personal training", "Nutrition coaching", "VIP perks"],
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-secondary to-background">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-4 text-white">
            Our <span className="text-primary">Programs</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Comprehensive training programs designed for every fitness goal
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-card to-secondary border border-border rounded-xl p-8 flex flex-col"
              >
                <h3 className="text-2xl font-bold text-white mb-2">{program.title}</h3>
                <p className="text-gray-400 mb-6 flex-1">{program.description}</p>

                <div className="mb-6">
                  <p className="text-3xl font-black text-primary mb-2">{program.price}</p>
                  <ul className="space-y-2">
                    {program.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2">
                  Get Started <ArrowRight className="w-4 h-4" />
                </Button>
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
