"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { 
  Plus, 
  Trash2, 
  Package, 
  Search,
  Loader2,
  MoreVertical,
  Image as ImageIcon,
  X,
  Pencil
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Sheet, 
  SheetContent, 
  SheetDescription, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger,
  SheetFooter,
  SheetClose
} from "@/components/ui/sheet";
import { toast } from "sonner";
import Image from "next/image";

import { Checkbox } from "@/components/ui/checkbox";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [productTypes, setProductTypes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    old_price: "",
    image: "",
    sold_count: "",
    rating: "5",
    category_id: "",
    brand_id: "",
    product_type_id: "",
    is_best_selling: false,
    is_top_rated: false,
    combo_pack_type: "" // "natural" or "organic"
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch Products with category and brand names
      const { data, error } = await supabase
        .from("products")
        .select(`
          *,
          categories(name),
          brands(name),
          product_types(name)
        `)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setProducts(data || []);

      // Fetch Categories
      const { data: catData } = await supabase.from("categories").select("*").order("name");
      setCategories(catData || []);

      // Fetch Brands
      const { data: brandsData } = await supabase.from("brands").select("*").order("name");
      setBrands(brandsData || []);

      // Fetch Product Types
      const { data: typesData } = await supabase.from("product_types").select("*").order("name");
      setProductTypes(typesData || []);

    } catch (error: any) {
      toast.error("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const uploadImage = async (file: File) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError, data } = await supabase.storage
      .from('product-images')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data: { publicUrl } } = supabase.storage
      .from('product-images')
      .getPublicUrl(filePath);

    return publicUrl;
  };

  const handleEdit = (product: any) => {
    setEditingId(product.id);
    setFormData({
      title: product.title || "",
      price: product.price?.toString() || "",
      old_price: product.old_price?.toString() || "",
      image: product.image || "",
      sold_count: product.sold_count?.toString() || "",
      rating: product.rating?.toString() || "5",
      category_id: product.category_id || "",
      brand_id: product.brand_id || "",
      product_type_id: product.product_type_id || "",
      is_best_selling: !!product.is_best_selling,
      is_top_rated: !!product.is_top_rated,
      combo_pack_type: product.combo_pack_type || ""
    });
    setImagePreview(product.image || null);
    setIsSheetOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.price) {
      toast.error("Please fill in the title and price");
      return;
    }

    try {
      setIsSubmitting(true);
      let finalImageUrl = formData.image;

      // If a file is selected, upload it first
      if (imageFile) {
        toast.loading("Uploading image...", { id: "upload" });
        finalImageUrl = await uploadImage(imageFile);
        toast.success("Image uploaded!", { id: "upload" });
      }

      const productData = {
        title: formData.title,
        price: parseFloat(formData.price),
        old_price: formData.old_price ? parseFloat(formData.old_price) : null,
        image: finalImageUrl || null,
        sold_count: formData.sold_count ? parseInt(formData.sold_count) : 0,
        rating: parseFloat(formData.rating),
        category_id: formData.category_id || null,
        brand_id: formData.brand_id || null,
        product_type_id: formData.product_type_id || null,
        is_best_selling: formData.is_best_selling,
        is_top_rated: formData.is_top_rated,
        is_combo_pack: !!formData.combo_pack_type,
        combo_pack_type: formData.combo_pack_type || null
      };

      if (editingId) {
        // Update existing product
        const { error } = await supabase
          .from("products")
          .update(productData)
          .eq("id", editingId);
        if (error) throw error;
        toast.success("Product updated successfully!");
      } else {
        // Insert new product
        const { error } = await supabase
          .from("products")
          .insert([productData]);
        if (error) throw error;
        toast.success("Product added successfully!");
      }

      setFormData({
        title: "",
        price: "",
        old_price: "",
        image: "",
        sold_count: "",
        rating: "5",
        category_id: "",
        brand_id: "",
        product_type_id: "",
        is_best_selling: false,
        is_top_rated: false,
        combo_pack_type: ""
      });
      setEditingId(null);
      setImageFile(null);
      setImagePreview(null);
      setIsSheetOpen(false);
      fetchData();
    } catch (error: any) {
      toast.error("Error: " + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteProduct = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) throw error;
      toast.success("Product deleted successfully");
      fetchData();
    } catch (error: any) {
      toast.error("Error deleting product: " + error.message);
    }
  };

  const filteredProducts = products.filter(p => 
    (p.title || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Package className="text-[#5B7C3B]" />
            Products Management
          </h1>
          <p className="text-gray-500">Add, edit or delete your shop products</p>
        </div>

        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button 
              className="bg-[#5B7C3B] hover:bg-[#4a6530] rounded-full gap-2 shadow-lg shadow-[#5B7C3B]/20"
              onClick={() => {
                setEditingId(null);
                setFormData({
                  title: "", price: "", old_price: "", image: "", sold_count: "", rating: "5", category_id: "", brand_id: "", product_type_id: "", is_best_selling: false, is_top_rated: false, combo_pack_type: ""
                });
                setImagePreview(null);
              }}
            >
              <Plus size={20} /> Add New Product
            </Button>
          </SheetTrigger>
          <SheetContent className="sm:max-w-md overflow-y-auto">
            <SheetHeader className="mb-6">
              <SheetTitle>{editingId ? "Edit Product" : "Add New Product"}</SheetTitle>
              <SheetDescription>
                {editingId ? "Update the product details below." : "Fill in the details below to add a new product to your shop."}
              </SheetDescription>
            </SheetHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Product Title *</Label>
                <Input 
                  id="title" 
                  name="title" 
                  placeholder="e.g. Healthy Glow Daily Cream" 
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select 
                    onValueChange={(value) => setFormData({...formData, category_id: value})}
                    value={formData.category_id}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Brand</Label>
                  <Select 
                    onValueChange={(value) => setFormData({...formData, brand_id: value})}
                    value={formData.brand_id}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Brand" />
                    </SelectTrigger>
                    <SelectContent>
                      {brands.map((brand) => (
                        <SelectItem key={brand.id} value={brand.id}>{brand.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Product Type</Label>
                <Select 
                  onValueChange={(value) => setFormData({...formData, product_type_id: value})}
                  value={formData.product_type_id}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Product Type (e.g. Serum, Cleanser)" />
                  </SelectTrigger>
                  <SelectContent>
                    {productTypes.map((type) => (
                      <SelectItem key={type.id} value={type.id}>{type.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4 bg-gray-50 p-4 rounded-lg border border-gray-100">
                <Label className="text-sm font-bold text-gray-700">Display Options (Homepage)</Label>
                <div className="grid grid-cols-1 gap-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="is_best_selling" 
                      checked={formData.is_best_selling}
                      onCheckedChange={(checked) => setFormData({...formData, is_best_selling: !!checked})}
                    />
                    <Label htmlFor="is_best_selling" className="text-sm cursor-pointer">Mark as Best Selling Product</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="is_top_rated" 
                      checked={formData.is_top_rated}
                      onCheckedChange={(checked) => setFormData({...formData, is_top_rated: !!checked})}
                    />
                    <Label htmlFor="is_top_rated" className="text-sm cursor-pointer">Mark as Top Rated Product</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="combo_natural" 
                      checked={formData.combo_pack_type === "natural"}
                      onCheckedChange={(checked) => setFormData({...formData, combo_pack_type: checked ? "natural" : ""})}
                    />
                    <Label htmlFor="combo_natural" className="text-sm cursor-pointer">Combo Pack (Natural Hygiene Oil)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="combo_organic" 
                      checked={formData.combo_pack_type === "organic"}
                      onCheckedChange={(checked) => setFormData({...formData, combo_pack_type: checked ? "organic" : ""})}
                    />
                    <Label htmlFor="combo_organic" className="text-sm cursor-pointer">Combo Pack (Organic Skin Care)</Label>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Price (TK) *</Label>
                  <Input 
                    id="price" 
                    name="price" 
                    type="number" 
                    placeholder="1500" 
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="old_price">Old Price (TK)</Label>
                  <Input 
                    id="old_price" 
                    name="old_price" 
                    type="number" 
                    placeholder="2000" 
                    value={formData.old_price}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Product Image</Label>
                <div className="flex flex-col gap-4">
                  {imagePreview && (
                    <div className="relative w-full h-40 bg-gray-50 rounded-lg overflow-hidden border border-dashed border-gray-200">
                      <Image 
                        src={imagePreview} 
                        alt="Preview" 
                        fill 
                        className="object-contain"
                      />
                      <Button 
                        type="button" 
                        variant="destructive" 
                        size="icon" 
                        className="absolute top-2 right-2 h-7 w-7 rounded-full"
                        onClick={() => {
                          setImageFile(null);
                          setImagePreview(null);
                        }}
                      >
                        <X size={14} />
                      </Button>
                    </div>
                  )}
                  <div className="flex items-center justify-center w-full">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-200 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <ImageIcon className="w-8 h-8 mb-3 text-gray-400" />
                        <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                        <p className="text-xs text-gray-400">PNG, JPG or WEBP (MAX. 2MB)</p>
                      </div>
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        onChange={handleFileChange}
                      />
                    </label>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-gray-100"></span>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-white px-2 text-gray-400">Or use URL</span>
                    </div>
                  </div>
                  <Input 
                    id="image" 
                    name="image" 
                    placeholder="https://example.com/image.jpg" 
                    value={formData.image}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="sold_count">Sold Count</Label>
                  <Input 
                    id="sold_count" 
                    name="sold_count" 
                    type="number" 
                    placeholder="120" 
                    value={formData.sold_count}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rating">Rating (1-5)</Label>
                  <Input 
                    id="rating" 
                    name="rating" 
                    type="number" 
                    step="0.1" 
                    min="1" 
                    max="5" 
                    value={formData.rating}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <SheetFooter className="pt-6">
                <SheetClose asChild>
                  <Button type="submit" className="w-full bg-[#5B7C3B] hover:bg-[#4a6530]" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      "Save Product"
                    )}
                  </Button>
                </SheetClose>
              </SheetFooter>
            </form>
          </SheetContent>
        </Sheet>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <Input 
              className="pl-10 max-w-sm rounded-full border-gray-200" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-4">
            <Loader2 className="h-8 w-8 text-[#5B7C3B] animate-spin" />
            <p className="text-gray-500">Loading products...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead className="w-[80px]">Image</TableHead>
                  <TableHead>Product Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Brand</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Sold</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>
                        <div className="relative w-12 h-12 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                          {product.image && (product.image.startsWith("http") || product.image.startsWith("/")) ? (
                            <Image 
                              src={product.image} 
                              alt={product.title} 
                              fill 
                              className="object-cover rounded-lg"
                              onError={(e) => {
                                // Fallback if image fails to load
                                (e.target as any).src = "/bb.png";
                              }}
                            />
                          ) : (
                            <div className="flex items-center justify-center h-full">
                              <ImageIcon size={20} className="text-gray-400" />
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium text-gray-900">{product.title}</TableCell>
                      <TableCell className="text-sm text-gray-500">{(product.categories as any)?.name || "—"}</TableCell>
                      <TableCell className="text-sm text-gray-500">{(product.brands as any)?.name || "—"}</TableCell>
                      <TableCell className="text-sm text-gray-500">{(product.product_types as any)?.name || "—"}</TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-bold text-[#5B7C3B]">{product.price} TK</span>
                          {product.old_price && (
                            <span className="text-xs text-gray-400 line-through">{product.old_price} TK</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{product.sold_count || 0}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-500">★</span>
                          <span>{product.rating || 5}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="text-blue-500 hover:text-blue-700 hover:bg-blue-50"
                            onClick={() => handleEdit(product)}
                          >
                            <Pencil size={18} />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="text-red-500 hover:text-red-700 hover:bg-red-50"
                            onClick={() => deleteProduct(product.id)}
                          >
                            <Trash2 size={18} />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-20 text-gray-500">
                      No products found. Add your first product!
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
}
