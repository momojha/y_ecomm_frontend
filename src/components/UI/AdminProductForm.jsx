import React, { useState } from 'react';

// AdminProductForm.jsx
// Tailwind-based, single-file React component for adding products with image upload (Cloudinary)
// Usage: place this component in frontend/src/components and ensure Tailwind is configured.

export default function AdminProductForm() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    imageUrl: '',
  });

  const [imagePreview, setImagePreview] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Handle simple input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  // Image upload to backend route: /api/products/upload
  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // local preview
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target.result);
    reader.readAsDataURL(file);

    // prepare form data
    const form = new FormData();
    form.append('image', file);

    try {
      setUploadingImage(true);
      setMessage({ type: '', text: '' });

      const res = await fetch('/api/products/upload', {
        method: 'POST',
        body: form,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Image upload failed');
      }

      // cloudinary url from backend
      setFormData((p) => ({ ...p, imageUrl: data.imageUrl }));
      setMessage({ type: 'success', text: 'Image uploaded successfully' });
    } catch (err) {
      console.error(err);
      setMessage({ type: 'error', text: err.message || 'Image upload error' });
    } finally {
      setUploadingImage(false);
    }
  };

  // Submit product
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    // basic validation
    if (!formData.name.trim() || !formData.category.trim() || formData.price === '' || formData.stock === '') {
      setMessage({ type: 'error', text: 'Please fill all required fields (*)' });
      return;
    }

    const payload = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      price: Number(formData.price),
      category: formData.category.trim(),
      stock: Number(formData.stock),
      imageUrl: formData.imageUrl,
    };

    try {
      setSaving(true);

      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to create product');
      }

      setMessage({ type: 'success', text: 'Product created successfully' });

      // reset form
      setFormData({ name: '', description: '', price: '', category: '', stock: '', imageUrl: '' });
      setImagePreview('');
    } catch (err) {
      console.error(err);
      setMessage({ type: 'error', text: err.message || 'Server error while creating product' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-semibold mb-2">Admin — Add New Product</h2>
        <p className="text-sm text-gray-500 mb-4">Add product details and upload an image. Fields marked with * are required.</p>

        {message.text && (
          <div
            className={`mb-4 p-3 rounded-md text-sm ${message.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Product Name *</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-200 p-2"
                placeholder="e.g. Ceramic Coffee Mug"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Category *</label>
              <input
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-200 p-2"
                placeholder="e.g. Kitchenware"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-200 p-2"
              placeholder="Short description for the product"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Price (₹) *</label>
              <input
                name="price"
                type="number"
                min="0"
                value={formData.price}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-200 p-2"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Stock *</label>
              <input
                name="stock"
                type="number"
                min="0"
                value={formData.stock}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-200 p-2"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Image URL (auto-filled)</label>
              <input
                name="imageUrl"
                value={formData.imageUrl}
                readOnly
                className="mt-1 block w-full rounded-md border-gray-200 bg-gray-50 p-2 text-sm"
                placeholder="Upload image to get URL"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-40 h-40 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center border border-dashed">
              {imagePreview ? (
                <img src={imagePreview} alt="preview" className="object-cover w-full h-full" />
              ) : (
                <div className="text-sm text-gray-400 text-center px-2">Image preview<br/><span className="text-xs">(Recommended 800x800)</span></div>
              )}
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700">Product Image *</label>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="mt-1 block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
              />

              {uploadingImage && <p className="text-xs text-gray-500 mt-2">Uploading image...</p>}
              {!uploadingImage && formData.imageUrl && (
                <p className="text-xs text-green-600 mt-2 break-all">Uploaded: {formData.imageUrl}</p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4">
            <button
              type="reset"
              onClick={() => { setFormData({ name: '', description: '', price: '', category: '', stock: '', imageUrl: '' }); setImagePreview(''); setMessage({ type: '', text: '' }); }}
              className="px-4 py-2 rounded-md border border-gray-300 text-sm hover:bg-gray-50"
            >
              Reset
            </button>

            <button
              type="submit"
              disabled={saving}
              className={`px-4 py-2 rounded-md text-sm font-medium text-white ${saving ? 'bg-gray-400' : 'bg-indigo-600 hover:bg-indigo-700'}`}>
              {saving ? 'Saving...' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
