import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { UploadCloud, Image as ImageIcon } from "lucide-react";

export default function AdminDashboard() {
  const [preview, setPreview] = useState(null);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Add Product */}
        <Card className="rounded-2xl shadow-lg">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4">Add New Product</h2>

            <div className="space-y-4">
              <Input placeholder="Product Name" />
              <Input placeholder="Price (₹)" type="number" />
              <Input placeholder="Category (Men / Women / Kids)" />
              <Textarea placeholder="Product Description" />

              {/* Image Upload */}
              <label className="border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50">
                <UploadCloud className="w-10 h-10 text-gray-400" />
                <p className="text-sm text-gray-500 mt-2">Click to upload product image</p>
                <input type="file" className="hidden" onChange={handleImage} />
              </label>

              {preview && (
                <div className="mt-4">
                  <p className="text-sm mb-2">Image Preview</p>
                  <img src={preview} alt="preview" className="w-full h-48 object-cover rounded-xl" />
                </div>
              )}

              <Button className="w-full rounded-xl">Add Product</Button>
            </div>
          </CardContent>
        </Card>

        {/* Inventory */}
        <Card className="rounded-2xl shadow-lg">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4">Inventory</h2>
            <div className="flex flex-col items-center justify-center h-64 text-gray-500">
              <ImageIcon className="w-12 h-12 mb-2" />
              <p>No products added yet</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
