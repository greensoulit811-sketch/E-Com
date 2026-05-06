"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, Star, ShieldCheck, Truck } from "lucide-react";

const galleryImages = [
  "/hero-skin.png",
  "/p2.png",
  "/p3.png",
  "/p4.png"
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full min-h-[90vh] bg-[#FDFCF9] overflow-hidden flex items-center">
      {/* Background Subtle Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#F3F5F1] -skew-x-6 transform origin-top-right hidden lg:block" />
      
      <div className="container mx-auto px-4 py-12 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="max-w-2xl order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#5B7C3B]/10 text-[#5B7C3B] text-xs font-bold uppercase tracking-widest mb-6">
              <Star size={14} className="fill-current" />
              <span>Premium Skin Care</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-[#1A1A1A] leading-[0.95] mb-8 tracking-tighter">
              Reveal Your <br />
              <span className="text-[#5B7C3B]">Natural</span> Glow.
            </h1>
            
            <p className="text-gray-500 text-lg md:text-xl mb-10 max-w-md leading-relaxed">
              Experience the power of organic ingredients meticulously blended for your skin's health and radiance.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6 mb-12">
              <button className="w-full sm:w-auto bg-[#1A1A1A] text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-[#5B7C3B] transition-all duration-500 shadow-2xl hover:shadow-[#5B7C3B]/40 group">
                Shop Collection
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="w-full sm:w-auto border-2 border-gray-200 text-gray-800 px-10 py-5 rounded-2xl font-bold hover:bg-gray-50 transition-all">
                View Gallery
              </button>
            </div>
            
            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-8 pt-8 border-t border-gray-100">
              <div className="flex items-center gap-3 text-gray-400">
                <ShieldCheck size={24} className="text-[#5B7C3B]" />
                <span className="text-sm font-semibold uppercase tracking-wider">100% Organic</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Truck size={24} className="text-[#5B7C3B]" />
                <span className="text-sm font-semibold uppercase tracking-wider">Free Shipping</span>
              </div>
            </div>
          </div>

          {/* Right Image Area */}
          <div className="relative order-1 lg:order-2 flex flex-col items-center gap-10 mt-12 lg:mt-20">
            
            {/* Main Big Image (Larger as requested) */}
            <div className="relative w-full max-w-[550px] aspect-square rounded-[2rem] overflow-hidden shadow-[0_60px_120px_-20px_rgba(0,0,0,0.12)] bg-white border-[6px] border-white transition-all duration-1000 group">
              <Image
                src={galleryImages[currentIndex]}
                alt="Active Collection"
                fill
                className="object-cover transition-all duration-1000 ease-in-out group-hover:scale-110"
                priority
              />
              
              {/* Overlay Badge */}
              <div className="absolute top-8 right-8 bg-black/10 backdrop-blur-md border border-white/40 px-6 py-2 rounded-full text-white font-bold text-[11px] uppercase tracking-[0.2em] shadow-xl">
                Trend 2024
              </div>
            </div>
            
            {/* --- Interactive Sliding Gallery --- */}
            <div className="w-full max-w-lg relative px-4">
               <div className="flex gap-5 items-center justify-center">
                  {galleryImages.map((img, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`relative w-20 h-20 md:w-28 md:h-28 rounded-xl overflow-hidden border-2 transition-all duration-500 shadow-xl ${
                        currentIndex === idx 
                          ? "border-[#5B7C3B] scale-110 shadow-[#5B7C3B]/30 ring-8 ring-[#5B7C3B]/5" 
                          : "border-white opacity-40 hover:opacity-100 scale-100"
                      }`}
                    >
                      <Image 
                        src={img} 
                        alt={`Thumbnail ${idx}`} 
                        fill
                        className="object-cover" 
                      />
                    </button>
                  ))}
               </div>
               
               {/* Progress Bar */}
               <div className="mt-10 w-full h-1 bg-gray-100 rounded-full overflow-hidden max-w-[200px] mx-auto">
                  <div 
                    className="h-full bg-[#5B7C3B] transition-all duration-[5000ms] ease-linear"
                    style={{ width: "100%", transform: `translateX(${(currentIndex - 3) * 25}%)` }}
                  />
               </div>
            </div>

            {/* Floating Featured Product Card */}
            <div className="absolute top-1/4 -left-20 hidden xl:block bg-white/95 backdrop-blur-2xl p-8 rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] border border-white/40 max-w-[280px] animate-bounce-slow">
               <div className="flex items-center gap-5 mb-5">
                  <div className="w-16 h-16 bg-[#F3F5F1] rounded-2xl flex items-center justify-center shadow-inner">
                     <Image src="/bb.png" alt="Product" width={40} height={40} className="object-contain" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-base">Face Glow Serum</h4>
                    <p className="text-[#5B7C3B] font-bold text-sm">$45.00</p>
                  </div>
               </div>
               <div className="flex items-center gap-2">
                  {[1,2,3,4,5].map(i => <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />)}
                  <span className="text-[12px] text-gray-400 font-bold ml-1">1.2k+ Global Reviews</span>
               </div>
            </div>

            {/* Decorative Background Elements (Now constrained) */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-5 pointer-events-none">
               <svg viewBox="0 0 200 200" fill="none" className="text-[#5B7C3B] w-full h-full scale-150">
                  <path d="M100 0C155.228 0 200 44.7715 200 100C200 155.228 155.228 200 100 200C44.7715 200 0 155.228 0 100C0 44.7715 44.7715 0 100 0Z" fill="currentColor"/>
               </svg>
            </div>
          </div>

        </div>
      </div>
      
      {/* Scroll Down */}
      <div className="absolute bottom-10 left-10 flex flex-col items-center gap-2 opacity-30">
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] rotate-90 mb-4">Scroll</span>
        <div className="w-[1px] h-12 bg-gray-900" />
      </div>
    </section>
  );
}