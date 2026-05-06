"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/productCard/ProductCard";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function BestSellingProducts() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBestSelling = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .eq("is_best_selling", true)
          .limit(5);

        if (error) throw error;

        if (data) {
          const mapped = data.map((p: any) => ({
            id: p.id,
            title: p.title,
            image: p.image || "/bb.png",
            rating: p.rating || 5,
            sold: `${p.sold_count || 0}`,
            oldPrice: p.old_price ? `${p.old_price} TK` : "",
            price: `${p.price} TK`
          }));
          setProducts(mapped);
        }
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBestSelling();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="animate-spin text-[#5B7C3B]" size={40} />
      </div>
    );
  }

  if (products.length === 0) return null;

  return (
    <section className="container mx-auto py-8 px-4">
      <div className="text-center mb-12">
        <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 font-serif">
          Best Selling Products
        </h2>
        <div className="w-20 h-1 bg-[#5B7C3B] mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 mb-10">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>

      <div className="flex justify-center">
        <Link href="/shop">
          <button className="flex items-center gap-2 bg-[#5B7C3B] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#4a6530] transition-all shadow-md hover:shadow-lg">
            View All Product
            <ArrowUpRight size={20} />
          </button>
        </Link>
      </div>
    </section>
  );
}
