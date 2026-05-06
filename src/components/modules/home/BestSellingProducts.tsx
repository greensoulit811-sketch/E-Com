import ProductCard from "@/components/productCard/ProductCard";
import { products } from "../../../../data/products";
import { ArrowUpRight } from "lucide-react";

export default function BestSellingProducts() {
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
        <button className="flex items-center gap-2 bg-[#5B7C3B] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#4a6530] transition-all shadow-md hover:shadow-lg">
          View All Product
          <ArrowUpRight size={20} />
        </button>
      </div>

    </section>
  );
}
