"use client";

import Image from "next/image";
import { Truck, Headset, CheckCircle, ShieldCheck, ArrowUpRight } from "lucide-react";

const features = [
  {
    icon: <Truck className="w-6 h-6 text-white" />,
    title: "Free Shipping",
    desc: "When ordering over $100",
  },
  {
    icon: <Headset className="w-6 h-6 text-white" />,
    title: "24/7 Online Support",
    desc: "When ordering over $100",
  },
  {
    icon: <CheckCircle className="w-6 h-6 text-white" />,
    title: "100% Original",
    desc: "When ordering over $100",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-white" />,
    title: "BSTI Certified",
    desc: "Fast & Hassle Free Delivery",
  },
];

export default function PromoSection() {
  return (
    <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        
        {/* Left Card: Lifestyle Banner */}
        <div className="relative h-[500px] rounded-xl overflow-hidden group shadow-md hover:shadow-lg transition-all duration-300 bg-[#EADED3]">
          <Image
            src="/bb.png" 
            alt="Skin Care"
            fill
            className="object-contain p-8 mt-20 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-12 left-0 right-0 text-center px-6">
            <h3 className="text-3xl font-bold text-gray-900 mb-2 font-serif">Premium Skin Care</h3>
            <p className="text-gray-600 font-medium mb-6">Experience the glow of nature</p>
            <button className="inline-flex items-center gap-2 bg-[#5B7C3B] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#4a6530] transition-all shadow-md">
              Shop Now
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>

        {/* Middle Card: Features List */}
        <div className="bg-[#F8F9F8] rounded-xl p-8 flex flex-col justify-center gap-8 shadow-sm border border-gray-100 h-[500px]">
          {features.map((item, idx) => (
            <div key={idx} className="flex items-center gap-4 group">
              <div className="bg-[#5B7C3B] p-3 rounded-full shadow-md group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-lg leading-tight">{item.title}</h4>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Card: Face Care Promo */}
        <div className="relative h-[500px] rounded-xl overflow-hidden group shadow-md hover:shadow-lg transition-all duration-300 bg-[#F3F4F6]">
          <Image
            src="/bb.png" 
            alt="Face Care"
            fill
            className="object-contain p-8 mt-20 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-12 left-0 right-0 text-center px-6">
            <h3 className="text-4xl font-bold text-[#5B7C3B] mb-2 font-serif">Face Care</h3>
            <p className="text-gray-600 font-medium mb-6">এখন সব কিছু পাচ্ছেন একটা কম্বোতে</p>
            <button className="inline-flex items-center gap-2 bg-[#5B7C3B] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#4a6530] transition-all shadow-md">
              Get Combo
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}


