import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface WideBannerProps {
  title: string;
  description: string;
  buttonText?: string;
  leftImage: string;
  rightImage: string;
  bgColor?: string;
  textColor?: string;
}

export default function WideBanner({
  title,
  description,
  buttonText = "Shop Now",
  leftImage,
  rightImage,
  bgColor = "bg-[#F3F5F3]",
  textColor = "text-gray-900"
}: WideBannerProps) {
  return (
    <section className={`w-full py-12 ${bgColor}`}>
      <div className="container mx-auto px-4 relative min-h-[300px] flex items-center justify-center text-center">
        
        {/* Left Side Image */}
        <div className="absolute left-0 bottom-0 w-1/4 h-full hidden lg:block">
          <Image
            src={leftImage}
            alt="Left visual"
            fill
            className="object-contain object-left-bottom"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-2xl mx-auto py-12">
          <h2 className={`text-2xl md:text-4xl font-bold ${textColor} mb-4 font-serif`}>
            {title}
          </h2>
          <p className="text-gray-600 text-sm md:text-base mb-8 max-w-lg mx-auto leading-relaxed">
            {description}
          </p>
          <button className="inline-flex items-center gap-2 bg-[#5B7C3B] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#4a6530] transition-all shadow-md hover:shadow-lg">
            {buttonText}
            <ArrowUpRight size={20} />
          </button>
        </div>

        {/* Right Side Image */}
        <div className="absolute right-0 bottom-0 w-1/4 h-full hidden lg:block">
          <Image
            src={rightImage}
            alt="Right visual"
            fill
            className="object-contain object-right-bottom"
          />
        </div>

      </div>
    </section>
  );
}

