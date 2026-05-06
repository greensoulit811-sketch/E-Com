import Image from "next/image";
// import Product from "@/components/modules/shop/ShopBanner";

export default function ShopBanner() {
  return (
    <main className="mt-16 container mx-auto px-4 mb-20 bg-white">
      {/* Shop Banner */}
      <section className="w-full">
        <div className="py-6 md:py-10">
          <div className="relative w-full aspect-[16/6] md:aspect-[21/7] rounded-[1rem] overflow-hidden">
            <Image
              src="/shop.png"
              alt="Personal Care Products Banner"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              priority
            />
            {/* Subtle premium overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        </div>
      </section>

      {/* Product Section */}
      {/* <section className="container mx-auto px-4">
        <Product />
      </section> */}
    </main>
  );
}
