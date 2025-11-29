export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent" />
      
      <div className="relative max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
              <span className="block text-balance">Instant Tech Stacks.</span>
              <span className="block text-blue-400 text-balance">Zero Overthinking.</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0 text-balance">
              Stop spending hours researching frameworks. Get a complete, production-ready tech stack tailored to your project in seconds.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-blue-500/50">
                Generate My Stack
              </button>
              <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white text-lg font-semibold rounded-lg border border-white/20 transition-all backdrop-blur-sm">
                Try Demo
              </button>
            </div>
          </div>

          {/* Right Dashboard Preview */}
          <div className="relative lg:block">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/20 border border-white/10 bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl">
              {/* Mock Dashboard Header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-900/50 border-b border-white/10">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              
              {/* Mock Dashboard Content */}
              <div className="p-6 space-y-4">
                <div className="space-y-2">
                  <div className="h-4 bg-gradient-to-r from-blue-500 to-transparent rounded w-32" />
                  <div className="h-8 bg-gradient-to-r from-slate-700 to-slate-800 rounded w-48" />
                </div>
                
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <div className="h-24 bg-gradient-to-br from-blue-600/20 to-blue-800/20 rounded-lg border border-blue-500/30 p-4">
                    <div className="w-8 h-8 bg-blue-500/50 rounded mb-2" />
                    <div className="h-2 bg-blue-400/40 rounded w-16" />
                  </div>
                  <div className="h-24 bg-gradient-to-br from-purple-600/20 to-purple-800/20 rounded-lg border border-purple-500/30 p-4">
                    <div className="w-8 h-8 bg-purple-500/50 rounded mb-2" />
                    <div className="h-2 bg-purple-400/40 rounded w-16" />
                  </div>
                  <div className="h-24 bg-gradient-to-br from-green-600/20 to-green-800/20 rounded-lg border border-green-500/30 p-4">
                    <div className="w-8 h-8 bg-green-500/50 rounded mb-2" />
                    <div className="h-2 bg-green-400/40 rounded w-16" />
                  </div>
                  <div className="h-24 bg-gradient-to-br from-orange-600/20 to-orange-800/20 rounded-lg border border-orange-500/30 p-4">
                    <div className="w-8 h-8 bg-orange-500/50 rounded mb-2" />
                    <div className="h-2 bg-orange-400/40 rounded w-16" />
                  </div>
                </div>
                
                <div className="space-y-2 pt-2">
                  <div className="h-3 bg-slate-700/50 rounded w-full" />
                  <div className="h-3 bg-slate-700/50 rounded w-5/6" />
                  <div className="h-3 bg-slate-700/50 rounded w-4/6" />
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}