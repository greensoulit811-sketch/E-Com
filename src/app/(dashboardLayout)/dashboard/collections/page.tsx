"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { 
  Plus, 
  Trash2, 
  FolderTree, 
  Award,
  Loader2,
  Search,
  Package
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "sonner";

export default function CollectionsPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [productTypes, setProductTypes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [newCategory, setNewCategory] = useState("");
  const [newBrand, setNewBrand] = useState("");
  const [newType, setNewType] = useState("");
  const [isSubmittingCat, setIsSubmittingCat] = useState(false);
  const [isSubmittingBrand, setIsSubmittingBrand] = useState(false);
  const [isSubmittingType, setIsSubmittingType] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const { data: catData } = await supabase.from("categories").select("*").order("name");
      const { data: brandData } = await supabase.from("brands").select("*").order("name");
      const { data: typeData } = await supabase.from("product_types").select("*").order("name");
      setCategories(catData || []);
      setBrands(brandData || []);
      setProductTypes(typeData || []);
    } catch (error: any) {
      toast.error("Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddCategory = async () => {
    if (!newCategory.trim()) return;
    try {
      setIsSubmittingCat(true);
      const { error } = await supabase.from("categories").insert([{ name: newCategory }]);
      if (error) throw error;
      toast.success("Category added!");
      setNewCategory("");
      fetchData();
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsSubmittingCat(false);
    }
  };

  const handleAddBrand = async () => {
    if (!newBrand.trim()) return;
    try {
      setIsSubmittingBrand(true);
      const { error } = await supabase.from("brands").insert([{ name: newBrand }]);
      if (error) throw error;
      toast.success("Brand added!");
      setNewBrand("");
      fetchData();
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsSubmittingBrand(false);
    }
  };

  const deleteCategory = async (id: string) => {
    if (!confirm("Delete this category?")) return;
    try {
      const { error } = await supabase.from("categories").delete().eq("id", id);
      if (error) throw error;
      toast.success("Category deleted");
      fetchData();
    } catch (error: any) {
      toast.error("Cannot delete category (it may have products)");
    }
  };

  const deleteBrand = async (id: string) => {
    if (!confirm("Delete this brand?")) return;
    try {
      const { error } = await supabase.from("brands").delete().eq("id", id);
      if (error) throw error;
      toast.success("Brand deleted");
      fetchData();
    } catch (error: any) {
      toast.error("Cannot delete brand (it may have products)");
    }
  };

  const handleAddType = async () => {
    if (!newType.trim()) return;
    try {
      setIsSubmittingType(true);
      const { error } = await supabase.from("product_types").insert([{ name: newType }]);
      if (error) throw error;
      toast.success("Product Type added!");
      setNewType("");
      fetchData();
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsSubmittingType(false);
    }
  };

  const deleteType = async (id: string) => {
    if (!confirm("Delete this product type?")) return;
    try {
      const { error } = await supabase.from("product_types").delete().eq("id", id);
      if (error) throw error;
      toast.success("Product type deleted");
      fetchData();
    } catch (error: any) {
      toast.error("Cannot delete product type (it may have products)");
    }
  };

  if (loading && categories.length === 0) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#5B7C3B]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Collections & Taxonomies</h1>
        <p className="text-gray-500">Manage your product classifications, brands, and types in one place.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Categories Section */}
        <Card className="shadow-sm border-gray-100 flex flex-col">
          <CardHeader className="bg-gray-50/50">
            <CardTitle className="flex items-center gap-2 text-lg">
              <FolderTree size={20} className="text-[#5B7C3B]" />
              Categories
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4 flex-1">
            <div className="flex gap-2">
              <Input 
                placeholder="Add Category..." 
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddCategory()}
              />
              <Button onClick={handleAddCategory} disabled={isSubmittingCat} className="bg-[#5B7C3B]">
                {isSubmittingCat ? <Loader2 className="animate-spin" size={16} /> : <Plus size={16} />}
              </Button>
            </div>
            <div className="max-h-[400px] overflow-y-auto border rounded-md">
              <Table>
                <TableBody>
                  {categories.map((cat) => (
                    <TableRow key={cat.id}>
                      <TableCell className="py-2">{cat.name}</TableCell>
                      <TableCell className="text-right py-2">
                        <Button variant="ghost" size="icon" onClick={() => deleteCategory(cat.id)} className="h-8 w-8 text-red-500">
                          <Trash2 size={14} />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Brands Section */}
        <Card className="shadow-sm border-gray-100 flex flex-col">
          <CardHeader className="bg-gray-50/50">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Award size={20} className="text-[#5B7C3B]" />
              Brands
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4 flex-1">
            <div className="flex gap-2">
              <Input 
                placeholder="Add Brand..." 
                value={newBrand}
                onChange={(e) => setNewBrand(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddBrand()}
              />
              <Button onClick={handleAddBrand} disabled={isSubmittingBrand} className="bg-[#5B7C3B]">
                {isSubmittingBrand ? <Loader2 className="animate-spin" size={16} /> : <Plus size={16} />}
              </Button>
            </div>
            <div className="max-h-[400px] overflow-y-auto border rounded-md">
              <Table>
                <TableBody>
                  {brands.map((brand) => (
                    <TableRow key={brand.id}>
                      <TableCell className="py-2">{brand.name}</TableCell>
                      <TableCell className="text-right py-2">
                        <Button variant="ghost" size="icon" onClick={() => deleteBrand(brand.id)} className="h-8 w-8 text-red-500">
                          <Trash2 size={14} />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Product Types Section */}
        <Card className="shadow-sm border-gray-100 flex flex-col">
          <CardHeader className="bg-gray-50/50">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Package size={20} className="text-[#5B7C3B]" />
              Product Types
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4 flex-1">
            <div className="flex gap-2">
              <Input 
                placeholder="Add Type (e.g. Serum)..." 
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddType()}
              />
              <Button onClick={handleAddType} disabled={isSubmittingType} className="bg-[#5B7C3B]">
                {isSubmittingType ? <Loader2 className="animate-spin" size={16} /> : <Plus size={16} />}
              </Button>
            </div>
            <div className="max-h-[400px] overflow-y-auto border rounded-md">
              <Table>
                <TableBody>
                  {productTypes.map((type) => (
                    <TableRow key={type.id}>
                      <TableCell className="py-2">{type.name}</TableCell>
                      <TableCell className="text-right py-2">
                        <Button variant="ghost" size="icon" onClick={() => deleteType(type.id)} className="h-8 w-8 text-red-500">
                          <Trash2 size={14} />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
