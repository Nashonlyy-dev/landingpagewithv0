import { Sparkles, BookOpen, Download } from 'lucide-react'

export default function FeaturesSection() {
  const features = [
    {
      icon: Sparkles,
      title: "AI-Chosen Tools",
      description: "Smart recommendations for frontend, backend, database, and hosting based on your project requirements. No more analysis paralysis."
    },
    {
      icon: BookOpen,
      title: "Real Project Examples",
      description: "See complete stack setups used in production apps. Learn from proven combinations that actually work at scale."
    },
    {
      icon: Download,
      title: "One-Click Export",
      description: "Export your entire tech stack as JSON or README with installation commands. Start building immediately."
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-900" />
      
      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-white text-balance">
            Built for Modern Developers
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto text-balance">
            Everything you need to make confident tech decisions
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1"
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Content */}
              <div className="relative space-y-4">
                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600/20 to-blue-800/20 border border-blue-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-blue-400" />
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-semibold text-white">
                  {feature.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}