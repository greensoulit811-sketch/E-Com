"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { 
  ChevronDown, 
  LayoutGrid, 
  List, 
  Search, 
  SlidersHorizontal, 
  X,
  Loader2,
  Package,
  FolderTree,
  Award,
  ChevronUp
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import ProductCard from "@/components/productCard/ProductCard"

export default function ShopContent() {
  const [products, setProducts] = useState<any[]>([]);
  const [dbCategories, setDbCategories] = useState<any[]>([]);
  const [dbBrands, setDbBrands] = useState<any[]>([]);
  const [dbProductTypes, setDbProductTypes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewType, setViewType] = useState<"grid" | "list">("grid");
  const [priceRange, setPriceRange] = useState([0, 50000]);
  
  // Filter States
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedProductType, setSelectedProductType] = useState<string | null>(null);

  // Collapsible States
  const [expanded, setExpanded] = useState({
    price: false,
    category: false,
    brand: false,
    type: false
  });

  const toggleSection = (section: string) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section as keyof typeof prev] }));
  };

  const fetchData = async () => {
    try {
      setLoading(true);

      const { data: catData } = await supabase.from("categories").select("*, products(count)").order("name");
      setDbCategories(catData || []);

      const { data: brandData } = await supabase.from("brands").select("*, products(count)").order("name");
      setDbBrands(brandData || []);

      const { data: typeData } = await supabase.from("product_types").select("*, products(count)").order("name");
      setDbProductTypes(typeData || []);

      let query = supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (selectedCategory) query = query.eq("category_id", selectedCategory);
      if (selectedBrand) query = query.eq("brand_id", selectedBrand);
      if (selectedProductType) query = query.eq("product_type_id", selectedProductType);

      query = query.gte("price", priceRange[0]).lte("price", priceRange[1]);

      const { data, error } = await query;
      if (error) throw error;
      setProducts(data || []);

    } catch (error: any) {
      console.error("Error fetching shop data:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedCategory, selectedBrand, selectedProductType, priceRange]);

  return (
    <section className="container mx-auto px-4 -mt-8 lg:mt-16">
      {/* Horizontal Filter Cards Section */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        
        {/* Price Filter Card */}
        <div className="bg-[#F8F9F7] rounded-xl overflow-hidden border border-gray-100 shadow-sm flex flex-col h-fit">
          <div 
            className="bg-[#F1F3EE] p-3 px-4 flex items-center justify-between cursor-pointer hover:bg-[#e9ece6] transition-colors"
            onClick={() => toggleSection("price")}
          >
            <h3 className="font-bold text-gray-800 text-sm">Filter By Price</h3>
            {expanded.price ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
          </div>
          {expanded.price && (
            <div className="p-5 flex-1 bg-white animate-in slide-in-from-top-2 duration-200">
              <Slider
                defaultValue={[0, 50000]}
                max={50000}
                step={500}
                value={priceRange}
                onValueChange={setPriceRange}
                className="mb-4"
              />
              <p className="text-xs font-bold text-gray-700">
                Price: <span className="text-[#5B7C3B]">{priceRange[0]} TK — {priceRange[1]} TK</span>
              </p>
            </div>
          )}
        </div>

        {/* Category Filter Card */}
        <div className="bg-[#F8F9F7] rounded-xl overflow-hidden border border-gray-100 shadow-sm flex flex-col h-fit">
          <div 
            className="bg-[#F1F3EE] p-3 px-4 flex items-center justify-between cursor-pointer hover:bg-[#e9ece6] transition-colors"
            onClick={() => toggleSection("category")}
          >
            <h3 className="font-bold text-gray-800 text-sm">Category</h3>
            <div className="flex items-center gap-2">
              {selectedCategory && <button onClick={(e) => { e.stopPropagation(); setSelectedCategory(null); }} className="text-[10px] text-red-500 font-bold uppercase">Clear</button>}
              {expanded.category ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
            </div>
          </div>
          {expanded.category && (
            <div className="p-3 flex-1 bg-white overflow-y-auto max-h-[200px] custom-scrollbar animate-in slide-in-from-top-2 duration-200">
              <ul className="space-y-1">
                {dbCategories.map((cat) => (
                  <li 
                    key={cat.id} 
                    className={`flex items-center justify-between p-1.5 px-2 rounded-md cursor-pointer transition-all text-xs ${selectedCategory === cat.id ? "bg-[#5B7C3B] text-white font-bold" : "hover:bg-gray-50 text-gray-600"}`}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    <span>{cat.name}</span>
                    <span className={`${selectedCategory === cat.id ? "text-white/80" : "text-gray-400"} font-normal`}>({cat.products?.[0]?.count || 0})</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Brands Filter Card */}
        <div className="bg-[#F8F9F7] rounded-xl overflow-hidden border border-gray-100 shadow-sm flex flex-col h-fit">
          <div 
            className="bg-[#F1F3EE] p-3 px-4 flex items-center justify-between cursor-pointer hover:bg-[#e9ece6] transition-colors"
            onClick={() => toggleSection("brand")}
          >
            <h3 className="font-bold text-gray-800 text-sm">Brands</h3>
            <div className="flex items-center gap-2">
              {selectedBrand && <button onClick={(e) => { e.stopPropagation(); setSelectedBrand(null); }} className="text-[10px] text-red-500 font-bold uppercase">Clear</button>}
              {expanded.brand ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
            </div>
          </div>
          {expanded.brand && (
            <div className="p-3 flex-1 bg-white overflow-y-auto max-h-[200px] custom-scrollbar animate-in slide-in-from-top-2 duration-200">
              <ul className="space-y-1">
                {dbBrands.map((brand) => (
                  <li 
                    key={brand.id} 
                    className={`flex items-center justify-between p-1.5 px-2 rounded-md cursor-pointer transition-all text-xs ${selectedBrand === brand.id ? "bg-[#5B7C3B] text-white font-bold" : "hover:bg-gray-50 text-gray-600"}`}
                    onClick={() => setSelectedBrand(brand.id)}
                  >
                    <span>{brand.name}</span>
                    <span className={`${selectedBrand === brand.id ? "text-white/80" : "text-gray-400"} font-normal`}>({brand.products?.[0]?.count || 0})</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Product Type Filter Card */}
        <div className="bg-[#F8F9F7] rounded-xl overflow-hidden border border-gray-100 shadow-sm flex flex-col h-fit">
          <div 
            className="bg-[#F1F3EE] p-3 px-4 flex items-center justify-between cursor-pointer hover:bg-[#e9ece6] transition-colors"
            onClick={() => toggleSection("type")}
          >
            <h3 className="font-bold text-gray-800 text-sm">Products Type</h3>
            <div className="flex items-center gap-2">
              {selectedProductType && <button onClick={(e) => { e.stopPropagation(); setSelectedProductType(null); }} className="text-[10px] text-red-500 font-bold uppercase">Clear</button>}
              {expanded.type ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
            </div>
          </div>
          {expanded.type && (
            <div className="p-3 flex-1 bg-white overflow-y-auto max-h-[200px] custom-scrollbar animate-in slide-in-from-top-2 duration-200">
              <ul className="space-y-1">
                {dbProductTypes.map((type) => (
                  <li 
                    key={type.id} 
                    className={`flex items-center justify-between p-1.5 px-2 rounded-md cursor-pointer transition-all text-xs ${selectedProductType === type.id ? "bg-[#5B7C3B] text-white font-bold" : "hover:bg-gray-50 text-gray-600"}`}
                    onClick={() => setSelectedProductType(type.id)}
                  >
                    <span>{type.name}</span>
                    <span className={`${selectedProductType === type.id ? "text-white/80" : "text-gray-400"} font-normal`}>({type.products?.[0]?.count || 0})</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Toolbar & Products Grid */}
      <div className="space-y-6">
        {/* Results Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between bg-white p-4 rounded-xl border border-gray-100 shadow-sm gap-4">
          <div className="text-gray-600 font-medium text-sm">
            <a href="/">Home</a> / <span className="text-gray-900 font-bold">Shop Page</span> — <span className="text-[#5B7C3B] font-bold">{products.length} Products</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-gray-50 p-1 rounded-lg">
              <Button 
                variant="ghost" 
                size="icon" 
                className={`h-8 w-8 rounded-md ${viewType === "grid" ? "bg-white text-[#5B7C3B] shadow-sm" : "text-gray-400"}`}
                onClick={() => setViewType("grid")}
              >
                <LayoutGrid size={18} />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className={`h-8 w-8 rounded-md ${viewType === "list" ? "bg-white text-[#5B7C3B] shadow-sm" : "text-gray-400"}`}
                onClick={() => setViewType("list")}
              >
                <List size={18} />
              </Button>
            </div>
            
            <div className="text-sm font-medium text-gray-500">
              Sort By: <span className="text-gray-900 cursor-pointer flex items-center gap-1 inline-flex">Popularity <ChevronDown size={14} /></span>
            </div>
          </div>
        </div>

        {/* Loading/Grid Section */}
        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <Loader2 className="animate-spin text-[#5B7C3B]" size={40} />
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-80 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
            <Package size={48} className="text-gray-300 mb-4" />
            <p className="text-gray-500 font-medium">No products found matching your filters.</p>
            <Button variant="link" className="text-[#5B7C3B]" onClick={() => {
              setSelectedCategory(null);
              setSelectedBrand(null);
              setSelectedProductType(null);
              setPriceRange([0, 50000]);
            }}>
              Reset All Filters
            </Button>
          </div>
        ) : (
          <div className={viewType === "grid" 
            ? "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6" 
            : "flex flex-col gap-6"
          }>
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  id: product.id,
                  title: product.title,
                  price: `${product.price} TK`,
                  oldPrice: product.old_price ? `${product.old_price} TK` : "",
                  image: product.image || "/bb.png",
                  rating: product.rating || 5,
                  sold: product.sold_count?.toString() || "0"
                }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
