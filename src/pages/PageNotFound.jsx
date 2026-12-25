
import React from 'react'
import { ArrowLeft, ArrowRight, House, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router'

function PageNotFound() {
  const navigate = useNavigate();

  return (
    <main className="relative min-h-screen overflow-hidden flex items-center justify-center bg-[#0E0E10] text-[#F5F2EB] px-5">

      {/* Background Glow */}
      <div className="absolute w-[450px] h-[450px] bg-[#F5A000]/10 rounded-full blur-[140px] -top-40 -left-40" />
      <div className="absolute w-[450px] h-[450px] bg-[#F5A000]/10 rounded-full blur-[140px] -bottom-40 -right-40" />

      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(#F5F2EB 1px, transparent 1px), linear-gradient(90deg, #F5F2EB 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}
      />

      {/* Main Content */}
      <section className="relative z-10 flex flex-col items-center text-center max-w-4xl">

        {/* Status */}
        <div className="flex items-center mt-10 gap-2 border border-[#F5A000]/30 bg-[#F5A000]/10 px-5 py-2 rounded-full mb-8">
          <Sparkles size={16} className="text-[#F5A000]" />
          <span className="text-sm font-semibold tracking-widest text-[#F5A000] uppercase">
            Oops! Something went wrong
          </span>
        </div>

        {/* 404 */}
        <h1 className="font-black leading-none tracking-tighter text-[clamp(9rem,25vw,22rem)] bg-gradient-to-b from-[#FFD27A] via-[#F5A000] to-[#A96F02] bg-clip-text text-transparent drop-shadow-[0_10px_40px_rgba(245,160,0,0.15)] select-none">
          404
        </h1>

        {/* Description */}
        <div className="mt-4 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Page Not Found<span className="text-[#F5A000]">.</span>
          </h2>

          <p className="text-[#A1A1AA] text-base md:text-lg leading-relaxed max-w-xl mx-auto">
            Looks like you've taken a wrong turn. The page you're looking for
            doesn't exist or may have been moved.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full justify-center">

          <button
            onClick={() => navigate("/")}
            className="group flex items-center justify-center gap-3 bg-[#F5A000] text-[#0E0E10] px-7 py-4 rounded-xl font-bold text-base hover:bg-[#FFB52E] hover:shadow-[0_0_30px_rgba(245,160,0,0.25)] transition-all duration-300 cursor-pointer w-full sm:w-auto"
          >
            <House size={20} />
            Back To Dashboard
            <ArrowRight size={19} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-3 border border-white/15 bg-white/5 text-[#F5F2EB] px-7 py-4 rounded-xl font-semibold hover:bg-white/10 hover:border-[#F5A000]/50 transition-all duration-300 cursor-pointer w-full sm:w-auto"
          >
            <ArrowLeft size={19} />
            Go Back
          </button>

        </div>

        {/* Footer Text */}
        <div className="mt-16 mb-10 flex items-center gap-2 text-sm text-[#66666D]">
          <span className="w-8 h-px bg-[#F5A000]/40" />
          <span>Lost in space? Let's get you home.</span>
          <span className="w-8 h-px bg-[#F5A000]/40" />
        </div>

      </section>
    </main>
  )
}

export default PageNotFound
