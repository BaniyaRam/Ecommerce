export default function Add() {
  return (
   <form className="max-w-xl p-6 mx-auto space-y-6 bg-white shadow-md rounded-2xl">
  <h1 className="text-2xl font-bold text-center">➕ Add Products</h1>

  <div>
    <label className="block mb-1 font-medium text-gray-700">Name</label>
    <input
      type="text"
      placeholder="Enter the name of the product"
      className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  </div>

  <div>
    <label className="block mb-1 font-medium text-gray-700">Description</label>
    <textarea
      name="productDescription"
      id="productDescription"
      placeholder="Enter the description about product"
      className="w-full h-24 p-2 border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
    ></textarea>
  </div>

  <div>
    <label className="block mb-1 font-medium text-gray-700">Price</label>
    <input
      type="number"
      placeholder="Enter Price"
      min="0"
      step="0.01"
      className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  </div>

  <button
    type="submit"
    className="w-full py-2 text-white transition bg-blue-600 rounded hover:bg-blue-700"
  >
    Add
  </button>
</form>

  );
}
