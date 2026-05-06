"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import ProductCard from "@/components/productCard/ProductCard";
import { supabase } from "@/lib/supabase";

export default function TwoBannerSection() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollRef1 = useRef<HTMLDivElement>(null);
  const scrollRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchComboPacks = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .eq("is_combo_pack", true);

        if (error) throw error;

        if (data) {
          const mapped = data.map((p: any) => ({
            id: p.id,
            title: p.title,
            image: p.image || "/bb.png",
            rating: p.rating || 5,
            sold: `${p.sold_count || 0}`,
            oldPrice: p.old_price ? `${p.old_price} TK` : "",
            price: `${p.price} TK`,
            combo_pack_type: p.combo_pack_type
          }));
          setProducts(mapped);
        }
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchComboPacks();
  }, []);

  const scroll = (ref: React.RefObject<HTMLDivElement | null>, direction: "left" | "right") => {
    if (ref.current) {
      const scrollAmount = 300;
      ref.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const ComboCard = ({ title, bannerColor, scrollRef, productList }: { title: string; bannerColor: string; scrollRef: React.RefObject<HTMLDivElement | null>; productList: any[] }) => (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm flex flex-col h-full">
      {/* Banner Header */}
      <div className={`relative h-48 ${bannerColor} p-8 flex items-start justify-between overflow-hidden`}>
        <div className="z-10">
          <h3 className="text-2xl font-bold text-gray-800 mb-2 font-serif">{title}</h3>
          <button className="text-[#5B7C3B] font-semibold text-sm flex items-center gap-1 border-b border-[#5B7C3B] hover:opacity-80 transition">
            See All Product <ArrowUpRight size={14} />
          </button>
        </div>
        
        {/* Decorative Image & Badge */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2">
           <Image 
             src="/bb.png" 
             alt="Banner" 
             fill 
             className="object-contain object-right p-4"
           />
           <div className="absolute bottom-4 right-1/2 translate-x-1/2 bg-[#5B7C3B] text-white w-12 h-12 rounded-full flex items-center justify-center text-[8px] font-bold text-center border-2 border-white shadow-lg z-20">
             100% <br /> NATURAL
           </div>
        </div>
      </div>

      {/* Product List */}
      <div className="p-4 relative">
        <div 
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-4"
        >
          {productList.length > 0 ? (
            productList.map((product) => (
              <div key={product.id} className="flex-shrink-0 w-[70%] sm:w-[45%] lg:w-[calc((100%-16px)/2)]">
                <ProductCard product={product} />
              </div>
            ))
          ) : (
            <div className="py-10 text-center w-full text-gray-400 italic">No combo packs found</div>
          )}
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="mt-auto p-4 flex justify-center gap-3 border-t border-gray-50">
        <button 
          onClick={() => scroll(scrollRef, "left")}
          className="p-2 rounded-md bg-white text-gray-400 border border-gray-200 hover:bg-[#5B7C3B] hover:text-white transition-all shadow-sm"
        >
          <ChevronLeft size={18} />
        </button>
        <button 
          onClick={() => scroll(scrollRef, "right")}
          className="p-2 rounded-md bg-white text-gray-400 border border-gray-200 hover:bg-[#5B7C3B] hover:text-white transition-all shadow-sm"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="animate-spin text-[#5B7C3B]" size={40} />
      </div>
    );
  }

  return (
    <section className="py-16 px-4 container mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 font-serif">
        Choose Your Combo Pack
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ComboCard 
          title="Natural Hygiene Oil" 
          bannerColor="bg-[#F3F4F1]" 
          scrollRef={scrollRef1} 
          productList={products.filter(p => p.combo_pack_type === "natural")} 
        />
        <ComboCard 
          title="Organic Skin Care" 
          bannerColor="bg-[#E9F0E6]" 
          scrollRef={scrollRef2} 
          productList={products.filter(p => p.combo_pack_type === "organic")} 
        />
      </div>
    </section>
  );
}
