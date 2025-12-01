import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { StickyCTA } from "@/components/sticky-cta"
import { ArrowRight, Zap, Users, Target } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary opacity-50" />
        <div className="absolute inset-0">
          <img src="/gym-fitness-training-weights-intense-workout.jpg" alt="BoldGym hero" className="w-full h-full object-cover opacity-20" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center py-20 md:py-0">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-4 leading-tight">
            BE <span className="text-primary">BOLD</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-4">Transform Your Body. Elevate Your Mind.</p>
          <p className="text-gray-400 mb-8 text-lg max-w-2xl mx-auto">
            Join BoldGym and become part of an elite fitness community. Expert coaching, proven results, unlimited
            potential.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg h-14 px-8 flex items-center gap-2"
            >
              Book Your Free Trial
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 text-lg h-14 px-8 bg-transparent"
            >
              Learn More
            </Button>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-4 md:gap-8">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary">+30%</p>
              <p className="text-sm text-gray-400">More Results</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary">5K+</p>
              <p className="text-sm text-gray-400">Active Members</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary">50+</p>
              <p className="text-sm text-gray-400">Expert Trainers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-center text-white">
            Elite <span className="text-primary">Programs</span>
          </h2>
          <p className="text-center text-gray-400 mb-12 text-lg">
            Choose from our comprehensive training programs designed for every goal
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Strength & Power",
                description: "Build muscle and max strength",
                icon: Zap,
                color: "from-primary/20 to-background",
              },
              {
                title: "Group Fitness",
                description: "High-energy classes with community",
                icon: Users,
                color: "from-primary/20 to-background",
              },
              {
                title: "Body Transformation",
                description: "Complete fitness and nutrition plan",
                icon: Target,
                color: "from-primary/20 to-background",
              },
            ].map((program, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-card to-secondary border border-border rounded-xl p-8 hover:border-primary transition-colors group"
              >
                <program.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-2 text-white">{program.title}</h3>
                <p className="text-gray-400 mb-4">{program.description}</p>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-primary hover:gap-4 transition-all"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-center">
        <h2 className="text-3xl md:text-4xl font-black mb-4 text-primary-foreground">Ready to Transform?</h2>
        <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          Start your free trial today and experience the BoldGym difference
        </p>
        <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
          Get Started Now
        </Button>
      </section>

      <Footer />
      <StickyCTA />
    </div>
  )
}
