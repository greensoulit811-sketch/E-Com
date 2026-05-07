import Image from "next/image";
import { ShoppingCart, Repeat } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

type Product = {
  id: any;
  title: string;
  image: string;
  rating: number;
  sold: string;
  oldPrice: string;
  price: string;
};

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="group bg-white overflow-hidden transition-all duration-300">

      {/* Image Container */}
      <div className="relative bg-[#F3F4F6] rounded-md flex items-center justify-center h-40 md:h-75 overflow-hidden">
        <Link href={`/products/${product.id}`} className="w-full h-full relative block">
          <div className="relative w-full h-full p-2">
            <Image
              src={product.image && (product.image.startsWith("http") || product.image.startsWith("/")) ? product.image : "/bb.png"}
              alt={product.title}
              fill
              className="object-contain mix-blend-multiply  group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        </Link>

        {/* Hover Actions Overlay */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 px-2 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
          <button 
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToCart(product); }}
            className="flex-1 flex items-center justify-center gap-1 bg-[#5B7C3B] text-white text-[9px] sm:text-xs px-2 py-2 sm:px-4 sm:py-4 rounded-full hover:bg-[#4a6530] transition shadow-lg active:scale-95 whitespace-nowrap"
          >
            <ShoppingCart size={12} className="sm:size-4" />
            <span className="hidden sm:inline text-sm font-semibold">Add to Cart</span>
            <span className="sm:hidden">Add to Cart</span>
          </button>
          <button className="flex items-center justify-center bg-white text-[#5B7C3B] p-2 sm:px-4 sm:py-3 rounded-lg hover:bg-gray-50 transition shadow-lg border border-gray-100">
            <Repeat size={12} className="sm:size-3.5" />
          </button>
        </div>

        {/* Badge (Optional: Rating) */}
        <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm px-2 py-1 rounded-md text-[12px] font-medium text-gray-700 flex items-center gap-1 shadow-sm z-10">
          <span className="text-yellow-500">★</span>
          {product.rating}
        </div>
      </div>

      {/* Product Details */}
      <Link href={`/products/${product.id}`}>
        <div className="p-3 md:p-4 text-center">
          <div className="text-[12px] uppercase tracking-wider text-gray-400 font-semibold mb-1">
            {product.sold} Sold
          </div>
          
          <h3 className="text-[16px] md:text-lg font-semibold text-gray-800 truncate mb-2 group-hover:text-[#5B7C3B] transition-colors">
            {product.title}
          </h3>

          <div className="flex flex-row items-center justify-center gap-2 md:gap-3 mt-auto">
            <span className="text-[16px] md:text-lg text-gray-400 line-through decoration-red-400/50">
              {product.oldPrice}
            </span>
            <span className="text-[16px] md:text-lg font-bold text-[#5B7C3B]">
              {product.price}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

