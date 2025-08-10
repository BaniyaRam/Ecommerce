import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/authContext";
import { CartContext } from "../Context/CartContext";

export default function Navbar() {
  const { cartItems } = useContext(CartContext);
  const cartCount = (cartItems || []).reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [searchText, setSearchText] = useState("");
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleSearch = () => {
    if (searchText.trim()) {
      navigate(`/?search=${encodeURIComponent(searchText)}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white shadow-md">
      <div className="flex items-center justify-between px-4 py-3 md:px-8">
        <h1 className="text-lg font-bold sm:text-xl md:text-2xl">
          ECOMMERCE APP
        </h1>

        <ul className="flex items-center gap-4 text-sm font-medium sm:gap-6 md:gap-8">
          <li>
            <Link to="/" className="transition hover:text-blue-600">
              Home
            </Link>
          </li>
          <li>
            <Link to="/" className="transition hover:text-blue-600">
              New Arrival
            </Link>
          </li>
          <li>
            <Link to="/" className="transition hover:text-blue-600">
              Contact
            </Link>
          </li>
          <li>
            <Link to="/" className="transition hover:text-blue-600">
              About Us
            </Link>
          </li>

          {/* ✅ Search */}
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search here"
              className="px-3 py-1 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleSearch}
              className="px-3 py-1 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              Search
            </button>
          </div>

          {/* Auth Buttons */}
          {!user ? (
            <>
              <Link
                to="/login"
                className="px-3 py-1 text-white bg-blue-600 border border-blue-700 rounded-full hover:bg-sky-500"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-3 py-1 text-white bg-blue-600 border border-blue-700 rounded-full hover:bg-sky-500"
              >
                SignUp
              </Link>
            </>
          ) : (
            <>
              <span className="text-sm italic font-semibold text-orange-700">
                {`Hello ${user.firstName}`}
              </span>
              <button
                onClick={handleLogout}
                className="px-3 py-1 text-red-600 transition border border-red-600 rounded-full hover:bg-red-50"
              >
                Logout
              </button>

              <Link to="/add">Add</Link>

              {/* ✅ Cart only when logged in */}
              <Link
                to="/cart"
                className="relative flex items-center px-4 py-1 text-white bg-blue-600 border border-blue-700 rounded-full hover:bg-sky-500"
              >
                🛒
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center w-5 h-5 -mt-2 -mr-2 text-xs font-bold text-white bg-red-600 rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
