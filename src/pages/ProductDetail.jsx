import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api";
import { CartContext } from "../Context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);
  useEffect(() => {
    api
      .get(`products/${id}`)
      .then((res) => res.data)
      .then((data) => setProducts(data))
      .catch((err) => console.error("error fcetching products", err));
  }, [id]);
  if (!products) return <p>Loading.....</p>;

  return (
    <div className="max-w-sm p-4 bg-white rounded-lg shadow-md">
      <div className="flex justify-center">
        <img
          src={products.thumbnail}
          alt={products.title}
          className="object-cover w-32 h-32 rounded-md"
        />
      </div>
      <div className="mt-4">
        <h2 className="text-lg font-semibold text-gray-800">
          {products.title}
        </h2>
        <p className="mt-1 text-sm text-gray-600">{products.description}</p>
        <p className="mt-2 text-base font-medium text-green-600">
          ${products.price}
        </p>
        <button
          onClick={() => addToCart(products)}
          className="w-full px-4 py-2 mt-4 text-white transition duration-200 bg-blue-600 rounded-md hover:bg-blue-700"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
