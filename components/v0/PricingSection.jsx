import { Check } from 'lucide-react'

export default function PricingSection() {
  const tiers = [
    {
      name: "Free",
      price: "$0",
      description: "Perfect for trying out StackPilot",
      features: [
        "Basic stack generation",
        "3 stacks per month",
        "Community support",
        "Export as README"
      ],
      cta: "Get Started",
      highlighted: false
    },
    {
      name: "Pro",
      price: "$19",
      description: "For professional developers",
      features: [
        "Unlimited stack generation",
        "Save custom presets",
        "Priority AI recommendations",
        "Export as JSON & README",
        "Advanced filtering options"
      ],
      cta: "Start Pro Trial",
      highlighted: true,
      badge: "Recommended"
    },
    {
      name: "Team",
      price: "$49",
      description: "Built for development teams",
      features: [
        "Everything in Pro",
        "Team collaboration tools",
        "Shared stack templates",
        "Custom export formats",
        "Dedicated support",
        "SSO & team management"
      ],
      cta: "Contact Sales",
      highlighted: false
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/95 via-slate-900 to-slate-900/95" />
      
      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-white text-balance">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto text-balance">
            Choose the plan that fits your workflow
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {tiers.map((tier, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                tier.highlighted
                  ? 'bg-gradient-to-br from-blue-600/10 to-blue-800/10 border-blue-500/50 shadow-xl shadow-blue-500/20 scale-105'
                  : 'bg-slate-800/30 border-white/10 hover:border-white/20'
              }`}
            >
              {/* Recommended Badge */}
              {tier.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 bg-blue-600 text-white text-sm font-semibold rounded-full">
                    {tier.badge}
                  </span>
                </div>
              )}

              {/* Content */}
              <div className="space-y-6">
                {/* Header */}
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white">
                    {tier.name}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {tier.description}
                  </p>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-white">
                    {tier.price}
                  </span>
                  <span className="text-gray-400">
                    /month
                  </span>
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all ${
                    tier.highlighted
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40'
                      : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                  }`}
                >
                  {tier.cta}
                </button>

                {/* Features List */}
                <div className="pt-6 border-t border-white/10">
                  <ul className="space-y-4">
                    {tier.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <Check className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                          tier.highlighted ? 'text-blue-400' : 'text-gray-400'
                        }`} />
                        <span className="text-gray-300 leading-relaxed">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}