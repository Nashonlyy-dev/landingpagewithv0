export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Senior Developer",
      quote: "StackPilot saved me hours of research when starting a new project. The AI recommendations were spot-on and production-ready.",
      avatar: "https://randomuser.me/api/portraits/med/women/27.jpg"
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO at TechFlow",
      quote: "We use StackPilot for all new initiatives. It's like having a senior architect review your tech choices instantly.",
      avatar: "https://randomuser.me/api/portraits/med/men/3.jpg"
    },
    {
      name: "Emily Watson",
      role: "Freelance Developer",
      quote: "The one-click export feature is a game changer. I can pitch clients with complete tech stacks in minutes, not days.",
      avatar: "https://randomuser.me/api/portraits/med/women/76.jpg"
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-900/95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent" />
      
      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-white text-balance">
            Loved by Developers
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto text-balance">
            Join thousands who build faster with confidence
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20 animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Glassmorphism Overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Content */}
              <div className="relative space-y-4">
                {/* Avatar */}
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-blue-500/30 group-hover:border-blue-400/50 transition-colors duration-300">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Quote */}
                <p className="text-gray-300 leading-relaxed text-balance">
                  "{testimonial.quote}"
                </p>
                
                {/* Author Info */}
                <div className="pt-2 border-t border-white/5">
                  <p className="font-semibold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}