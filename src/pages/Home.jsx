import { useContext, useEffect, useState } from "react";
import HeroSection from "../components/HeroSection";
import api from "../../api";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { CartContext } from "../Context/CartContext";
import { fetchAllProducts, searchProducts } from "../api/ProductApi";
import { AuthContext } from "../Context/authContext";
import { toast } from "react-toastify";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [sortOption, setSortOption] = useState("");
  const { addToCart } = useContext(CartContext);
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search");
  const [category, setCategory] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { user, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const productPerPage = 12;
  const [totalProducts, setTotalProducts] = useState(0);
  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error("You must be logged in to add to cart");
      // navigate("/login");
      return;
    }
    addToCart(products);
    toast.success("Added to cart");
  };

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/products/categories");
        const data = res.data;
        setCategory(data);
      } catch (error) {
        console.error("Error fetching categories", error);
      }
    };
    fetchCategories();
  }, []);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let data;

        if (searchQuery) {
          data = await searchProducts(searchQuery, productPerPage, currentPage);
        } else if (selectedCategory) {
          const res = await api.get(
            `/products/category/${selectedCategory}?limit=${productPerPage}&skip=${
              (currentPage - 1) * productPerPage
            }`
          );
          data = { products: res.data.products, total: res.data.total };
        } else {
          data = await fetchAllProducts(productPerPage, currentPage);
        }

        setTotalProducts(data.total);
        let sortedProducts = [...data.products]; // ✅ fix here

        if (sortOption === "price-asc") {
          sortedProducts.sort((a, b) => a.price - b.price);
        } else if (sortOption === "price-des") {
          sortedProducts.sort((a, b) => b.price - a.price);
        } else if (sortOption === "name-asc") {
          sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
        } else if (sortOption === "name-des") {
          sortedProducts.sort((a, b) => b.title.localeCompare(a.title));
        }

        setProducts(sortedProducts);
      } catch (error) {
        console.error("Error fetching products", error);
      }
    };

    fetchProducts();
  }, [searchQuery, selectedCategory, currentPage, sortOption]);

  return (
    <>
      <HeroSection />

      <div className="px-4 py-8 mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold text-center text-gray-900">
          All Products
        </h1>

        <h2 className="mb-4 text-xl font-semibold text-center text-gray-700">
          {searchQuery
            ? `Search result for "${searchQuery}"`
            : selectedCategory
            ? `Category: ${selectedCategory}`
            : "All Products"}
        </h2>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center mb-6">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 m-2 text-sm font-medium rounded-full transition 
              ${
                !selectedCategory
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-blue-100"
              }`}
          >
            All
          </button>

          {Array.isArray(category) &&
            category.map((cat) => {
              const categoryName =
                typeof cat === "string" ? cat : cat.name || cat.slug;
              return (
                <button
                  key={categoryName}
                  onClick={() => setSelectedCategory(categoryName)}
                  className={`px-4 py-2 m-2 text-sm font-medium rounded-full transition 
                    ${
                      selectedCategory === categoryName
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-800 hover:bg-blue-100"
                    }`}
                >
                  {categoryName}
                </button>
              );
            })}
        </div>

        <div>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="">Sortby</option>
            <option value="price-asc">Price:Low to High</option>
            <option value="price-des">Price:High to Low</option>
            <option value="name-asc">Name:A to Z</option>
            <option value="name-des">Name:Z to A</option>
          </select>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <div key={product.id} className="flex flex-col">
              <Link
                to={`/product/${product.id}`}
                className="overflow-hidden transition duration-300 bg-white rounded-lg shadow-md hover:shadow-lg"
              >
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="object-cover w-full h-48"
                />
                <div className="p-4">
                  <h2 className="mb-2 text-lg font-semibold text-gray-900">
                    {product.title}
                  </h2>
                  <p className="mb-1 font-bold text-gray-800">
                    ${product.price}
                  </p>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {product.description}
                  </p>
                </div>
              </Link>
              <button
                // onClick={() => {
                //   if (!user) {
                //     alert("Please login first to add items to cart.");
                //   } else {
                //     addToCart(product);
                //   }
                // }}
                onClick={handleAddToCart}
                className="w-full px-4 py-2 mt-4 text-white transition duration-200 bg-blue-600 rounded-md hover:bg-blue-700"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 text-sm font-medium text-gray-700 transition bg-gray-200 rounded hover:bg-gray-300"
          >
            Previous
          </button>
          <span className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded">
            {currentPage}
          </span>
          <button
            onClick={() => setCurrentPage((prev) => prev + 1)}
            disabled={currentPage * productPerPage >= totalProducts}
            className="px-4 py-2 text-sm font-medium text-gray-700 transition bg-gray-200 rounded hover:bg-gray-300"
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}
