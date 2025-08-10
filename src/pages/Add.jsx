// export default function Add() {
//   return (
//    <form className="max-w-xl p-6 mx-auto space-y-6 bg-white shadow-md rounded-2xl">
//   <h1 className="text-2xl font-bold text-center">➕ Add Products</h1>

//   <div>
//     <label className="block mb-1 font-medium text-gray-700">Name</label>
//     <input
//       type="text"
//       placeholder="Enter the name of the product"
//       className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
//     />
//   </div>

//   <div>
//     <label className="block mb-1 font-medium text-gray-700">Description</label>
//     <textarea
//       name="productDescription"
//       id="productDescription"
//       placeholder="Enter the description about product"
//       className="w-full h-24 p-2 border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
//     ></textarea>
//   </div>

//   <div>
//     <label className="block mb-1 font-medium text-gray-700">Price</label>
//     <input
//       type="number"
//       placeholder="Enter Price"
//       min="0"
//       step="0.01"
//       className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
//     />
//   </div>

//   <button
//     type="submit"
//     className="w-full py-2 text-white transition bg-blue-600 rounded hover:bg-blue-700"
//   >
//     Add
//   </button>
// </form>

//   );
// }
import React, { useState } from "react";
import { toast } from "react-toastify";
import { z } from "zod";

const productSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z
    .number({ invalid_type_error: "Price must be a number" })
    .positive("Price must be greater than 0"),
  brand: z.string().min(1, "Brand is required"),
  category: z.string().min(1, "Category is required"),
  thumbnail: z
    .string()
    .optional()
    .refine((v) => !v || /^https?:\/\/.+/.test(v), {
      message: "Thumbnail must be a valid URL or empty",
    }),
});

export default function AddProductWithZod() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    brand: "",
    category: "",
    thumbnail: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // convert price to number for validation
    const toValidate = {
      ...formData,
      price: formData.price === "" ? NaN : Number(formData.price),
    };

    const result = productSchema.safeParse(toValidate);

    if (!result.success) {
      // transform zod errors to a simple object
      const fieldErrors = {};
      const zodErr = result.error.flatten();
      for (const key in zodErr.fieldErrors) {
        if (zodErr.fieldErrors[key] && zodErr.fieldErrors[key].length > 0) {
          fieldErrors[key] = zodErr.fieldErrors[key][0];
        }
      }
      setErrors(fieldErrors);
      toast.error("Please fix the highlighted fields");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        title: result.data.title,
        description: result.data.description,
        price: result.data.price,
        brand: result.data.brand,
        category: result.data.category,
        thumbnail: result.data.thumbnail || undefined,
      };

      const res = await fetch("https://dummyjson.com/products/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Product added successfully!");
        setFormData({
          title: "",
          description: "",
          price: "",
          brand: "",
          category: "",
          thumbnail: "",
        });
        setErrors({});
      } else {
        toast.error(data.message || "Failed to add product");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error adding product.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl px-4 py-6 mx-auto bg-white rounded-md shadow-md">
      <h2 className="mb-4 text-2xl font-bold text-center text-blue-600">
        Add Product
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Product Title"
            className={`w-full px-3 py-2 border rounded ${
              errors.title ? "border-red-500" : "border-gray-300"
            }`}
            aria-invalid={!!errors.title}
            aria-describedby={errors.title ? "title-error" : undefined}
          />
          {errors.title && (
            <p id="title-error" className="mt-1 text-sm text-red-600">
              {errors.title}
            </p>
          )}
        </div>

        <div>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Product Description"
            className={`w-full px-3 py-2 border rounded ${
              errors.description ? "border-red-500" : "border-gray-300"
            }`}
            aria-invalid={!!errors.description}
            aria-describedby={
              errors.description ? "description-error" : undefined
            }
          />
          {errors.description && (
            <p id="description-error" className="mt-1 text-sm text-red-600">
              {errors.description}
            </p>
          )}
        </div>

        <div>
          <input
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Price"
            className={`w-full px-3 py-2 border rounded ${
              errors.price ? "border-red-500" : "border-gray-300"
            }`}
            aria-invalid={!!errors.price}
            aria-describedby={errors.price ? "price-error" : undefined}
          />
          {errors.price && (
            <p id="price-error" className="mt-1 text-sm text-red-600">
              {errors.price}
            </p>
          )}
        </div>

        <div>
          <input
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            placeholder="Brand"
            className={`w-full px-3 py-2 border rounded ${
              errors.brand ? "border-red-500" : "border-gray-300"
            }`}
            aria-invalid={!!errors.brand}
            aria-describedby={errors.brand ? "brand-error" : undefined}
          />
          {errors.brand && (
            <p id="brand-error" className="mt-1 text-sm text-red-600">
              {errors.brand}
            </p>
          )}
        </div>

        <div>
          <input
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Category"
            className={`w-full px-3 py-2 border rounded ${
              errors.category ? "border-red-500" : "border-gray-300"
            }`}
            aria-invalid={!!errors.category}
            aria-describedby={errors.category ? "category-error" : undefined}
          />
          {errors.category && (
            <p id="category-error" className="mt-1 text-sm text-red-600">
              {errors.category}
            </p>
          )}
        </div>

        <div>
          <input
            name="thumbnail"
            value={formData.thumbnail}
            onChange={handleChange}
            placeholder="Thumbnail URL (optional)"
            className={`w-full px-3 py-2 border rounded ${
              errors.thumbnail ? "border-red-500" : "border-gray-300"
            }`}
            aria-invalid={!!errors.thumbnail}
            aria-describedby={errors.thumbnail ? "thumbnail-error" : undefined}
          />
          {errors.thumbnail && (
            <p id="thumbnail-error" className="mt-1 text-sm text-red-600">
              {errors.thumbnail}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 font-semibold text-white bg-blue-600 rounded hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? "Submitting..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}
