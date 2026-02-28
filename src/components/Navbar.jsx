import { useState } from "react";
import { Menu, X } from "lucide-react"; 

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-xl font-semibold text-gray-800">AngelList</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-gray-600 font-medium">
          <li className="hover:text-black cursor-pointer">Products</li>
          <li className="hover:text-black cursor-pointer">Pricing</li>
          <li className="hover:text-black cursor-pointer">Resources</li>
        </ul>

        {/* Right Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-gray-600 hover:text-black">Sign in</button>
          <button className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-black">
            Get started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-6 pb-4">
          <ul className="flex flex-col gap-4 text-gray-700 font-medium">
            <li>Products</li>
            <li>Pricing</li>
            <li>Resources</li>
          </ul>

          <div className="flex flex-col gap-3 mt-4">
            <button className="text-gray-700 border py-2 rounded-lg">
              Sign in
            </button>
            <button className="bg-gray-900 text-white py-2 rounded-lg">
              Get started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}