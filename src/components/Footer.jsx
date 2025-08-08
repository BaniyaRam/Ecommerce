import { FaFacebook, FaYoutube, FaInstagram } from "react-icons/fa";
export default function Footer() {
  return (
    <footer className="px-6 py-10 text-black bg-gray-600">
      <div className="grid grid-cols-1 gap-8 mx-auto text-center max-w-7xl md:grid-cols-3 md:text-left">
        {/* Contact Section */}
        <div>
          <h5 className="mb-2 text-lg font-semibold">Contact us</h5>
          <p>9817161612</p>
        </div>

        {/* Categories Section */}
        <div>
          <h5 className="mb-2 text-lg font-semibold">Categories</h5>
          <ul className="space-y-1">
            <li>Men</li>
            <li>Women</li>
            <li>Children</li>
            <li>Kitchen Items</li>
            <li>Electrical Appliances</li>
          </ul>
        </div>

        {/* Social Media Section */}
        <div>
          <h5 className="mb-2 text-lg font-semibold">Follow Us</h5>
          <ul className="space-y-2">
            <li className="flex items-center justify-center gap-2 md:justify-start">
              <FaFacebook className="text-blue-600" /> Facebook
            </li>
            <li className="flex items-center justify-center gap-2 md:justify-start">
              <FaYoutube className="text-red-600" /> Youtube
            </li>
            <li className="flex items-center justify-center gap-2 md:justify-start">
              <FaInstagram className="text-pink-500" /> Instagram
            </li>
          </ul>
        </div>
        <div className="text-center text-gray-100 hover:bg-sky-800">
          <p className="text-center">
            Copyrights {new Date().getFullYear()} Ecommerce.All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
