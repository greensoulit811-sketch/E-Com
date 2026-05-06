import Image from "next/image";
import { ArrowUpRight, Phone } from "lucide-react";

interface CallToActionBannerProps {
  title: string;
  description: string;
  buttonText?: string;
  buttonLink?: string;
  phoneNumber: string;
  mainImage: string;
}

export default function CallToActionBanner({
  title,
  description,
  buttonText = "All Product",
  buttonLink = "/products",
  phoneNumber,
  mainImage,
}: CallToActionBannerProps) {
  return (
    <section className="w-full bg-[#F9F8F3] relative overflow-hidden py-16 md:py-0 min-h-[450px] flex items-center">
      
      {/* --- Background Abstract Elements (Matching the screenshot) --- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Large Leafy Shape (Green) */}
        <div className="absolute top-[-10%] right-[30%] w-[500px] h-[500px] opacity-20 transform rotate-12">
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#5B7C3B]">
                <path d="M100 0C150 50 200 80 200 130C200 180 150 200 100 200C50 200 0 180 0 130C0 80 50 50 100 0Z" fill="currentColor" />
            </svg>
        </div>
        
        {/* Yellow Floral/Sun Shape */}
        <div className="absolute bottom-[10%] right-[45%] w-32 h-32 md:w-48 md:h-48 opacity-40">
           <svg viewBox="0 0 100 100" fill="none" className="text-yellow-400">
              <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill="currentColor" />
           </svg>
        </div>

        {/* Floating Green Stars/Icons */}
        <div className="absolute top-1/4 right-[20%] w-8 h-8 text-[#5B7C3B] opacity-40 animate-pulse">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z"/></svg>
        </div>
        <div className="absolute bottom-1/4 right-[10%] w-10 h-10 text-[#5B7C3B] opacity-30">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z"/></svg>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          
          {/* Left Content */}
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-bold text-[#1A1A1A] mb-6 font-serif leading-[1.1] tracking-tight">
              {title}
            </h2>
            <p className="text-gray-500 text-sm md:text-lg mb-10 leading-relaxed max-w-lg font-medium">
              {description}
            </p>
            
            <div className="flex flex-wrap items-center gap-8">
              <button className="bg-[#5B7C3B] text-white px-10 py-4 rounded-xl font-bold flex items-center gap-3 hover:bg-[#4a6530] transition-all shadow-xl hover:shadow-[#5b7c3b]/30 transform hover:-translate-y-1">
                {buttonText}
                <ArrowUpRight size={22} />
              </button>
              
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-14 h-14 rounded-full border-2 border-[#5B7C3B]/20 flex items-center justify-center text-[#5B7C3B] bg-white shadow-lg group-hover:bg-[#5B7C3B] group-hover:text-white transition-all duration-300">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-[11px] text-gray-400 font-bold uppercase tracking-[0.2em] mb-0.5">Make A Call</p>
                  <p className="text-lg font-bold text-[#1A1A1A] group-hover:text-[#5B7C3B] transition-colors">{phoneNumber}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Model Image Area */}
          <div className="relative h-[400px] md:h-[600px] w-full flex items-center justify-center lg:justify-end">
             
             {/* "ORGANIC SKIN" side text */}
             <div className="absolute right-[-20px] top-1/4 select-none opacity-20 font-black text-7xl md:text-9xl text-[#5B7C3B] leading-none pointer-events-none uppercase rotate-90 lg:rotate-0 lg:static lg:block">
                ORGANIC<br/><span className="text-transparent border-t-2 border-[#5B7C3B]/40">SKIN</span>
             </div>
             
             {/* Main Model Image */}
             <div className="absolute inset-0 lg:left-auto lg:right-0 lg:w-[120%] h-full flex items-end justify-center lg:justify-end overflow-visible">
               <div className="relative w-full h-[110%] max-w-md lg:max-w-xl">
                  <Image
                    src={mainImage}
                    alt="Model"
                    fill
                    className="object-contain object-bottom drop-shadow-[0_35px_35px_rgba(0,0,0,0.15)]"
                    priority
                  />
               </div>
             </div>
             
          </div>

        </div>
      </div>
    </section>
  );
}
