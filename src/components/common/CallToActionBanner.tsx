import Image from "next/image";
import { ArrowUpRight, Phone } from "lucide-react";

interface CallToActionBannerProps {
  title: string;
  description: string;
  buttonText?: string;
  buttonLink?: string;
  phoneNumber: string;
  mainImage: string;
  bgColor?: string;
}

export default function CallToActionBanner({
  title,
  description,
  buttonText = "All Product",
  buttonLink = "/products",
  phoneNumber,
  mainImage,
  bgColor = "bg-[#F9F8F3]"
}: CallToActionBannerProps) {
  return (
    <section className={`w-full py-12 md:py-20 overflow-hidden ${bgColor} relative`}>
      {/* Background Illustrations - Now relative to the full section */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-64 h-64 border-[1px] border-[#5B7C3B]/20 rounded-full -translate-y-1/2" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 border-[1px] border-[#5B7C3B]/10 rounded-full translate-y-1/2" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          
          {/* Left Content */}
          <div className="max-w-xl py-8 md:py-0">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 font-serif leading-tight">
              {title}
            </h2>
            <p className="text-gray-600 text-sm md:text-base mb-10 leading-relaxed max-w-md">
              {description}
            </p>
            
            <div className="flex flex-wrap items-center gap-6">
              <button className="bg-[#5B7C3B] text-white px-8 py-3.5 rounded-xl font-bold flex items-center gap-2 hover:bg-[#4a6530] transition-all shadow-lg hover:shadow-xl">
                {buttonText}
                <ArrowUpRight size={20} />
              </button>
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 bg-white shadow-sm">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Make A Call</p>
                  <p className="text-sm md:text-base font-bold text-gray-800">{phoneNumber}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content / Image Area */}
          <div className="relative h-[350px] md:h-[500px] w-full flex items-center justify-center lg:justify-end">
             {/* Large "ORGANIC SKIN" background text */}
             <div className="absolute right-0 top-1/4 select-none opacity-10 font-black text-6xl md:text-8xl text-[#5B7C3B] leading-none pointer-events-none">
                ORGANIC<br/>SKIN
             </div>
             
             {/* Main Model Image */}
             <div className="relative w-full h-full lg:max-w-md">
               <Image
                 src={mainImage}
                 alt="Model"
                 fill
                 className="object-contain object-right-bottom drop-shadow-2xl"
               />
             </div>
             
             {/* Decorative element */}
             <div className="absolute left-0 lg:left-auto lg:right-full bottom-1/4 w-24 h-24 md:w-32 md:h-32 opacity-20 pointer-events-none">
               <svg viewBox="0 0 100 100" fill="currentColor" className="text-yellow-500">
                  <path d="M50 0 C60 30 90 40 100 50 C90 60 60 70 50 100 C40 70 10 60 0 50 C10 40 40 30 50 0" />
               </svg>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}

