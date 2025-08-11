import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaUser,
  FaShoppingCart,
  FaSignInAlt,
  FaSearch,
  FaBars,
  FaTimes,
  FaChevronDown,
  FaChevronUp
} from "react-icons/fa";

const Navbar = () => {
  // const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const categories = [
    { name: "Electronics", to: "/category/electronics" },
    { name: "Clothing", to: "/category/clothing" },
    { name: "Home & Kitchen", to: "/category/home" },
    { name: "Beauty", to: "/category/beauty" },
  ];

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const toggleDropdown = (dropdown) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/search?q=${searchQuery}`);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Desktop Nav */}
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
           <Link to="/" className="text-2xl font-bold text-blue-600 flex items-center mr-5">
                     
                      <span className="hidden sm:inline">BAZAARLY</span>
                    </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <Link to="/shop" className="hover:text-blue-600 transition-colors">
              Shop
            </Link>
            
            {/* Categories Dropdown */}
            <div className="relative">
              <button 
                onClick={() => toggleDropdown('categories')}
                className="flex items-center hover:text-blue-600 transition-colors"
              >
                Categories <FaChevronDown className="ml-1 text-xs" />
              </button>
              
              <AnimatePresence>
                {openDropdown === 'categories' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-md py-1 z-50"
                  >
                    {categories.map((category) => (
                      <Link
                        key={category.to}
                        to={category.to}
                        className="block px-4 py-2 hover:bg-gray-100"
                      >
                        {category.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <Link to="/contact" className="hover:text-blue-600 transition-colors">
              Contact
            </Link>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center mx-4 flex-1 max-w-md">
            <form onSubmit={handleSearch} className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-600"
              >
                <FaSearch />
              </button>
            </form>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            {user ? (
              <Link
                to="/account"
                className="hidden md:flex items-center hover:text-blue-600"
              >
                <FaUser className="mr-1" /> Account
              </Link>
            ) : (
              <Link
                to="/login"
                className="hidden md:flex items-center hover:text-blue-600"
              >
                <FaSignInAlt className="mr-1" /> Login
              </Link>
            )}
            
            <Link
              to="/cart"
              className="relative hover:text-blue-600"
            >
              <FaShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                0
              </span>
            </Link>
            
            <button className="hidden md:block ml-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors">
              Become a Seller
            </button>
            
            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden text-gray-700 hover:text-blue-600"
            >
              {mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-white overflow-hidden"
            >
              <div className="px-4 py-2 space-y-2">
                {/* Mobile Search */}
                <form onSubmit={handleSearch} className="mb-2">
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search products..."
                      className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="submit"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                    >
                      <FaSearch />
                    </button>
                  </div>
                </form>

                <Link
                  to="/"
                  className="block py-2 px-2 hover:bg-gray-100 rounded"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  to="/shop"
                  className="block py-2 px-2 hover:bg-gray-100 rounded"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Shop
                </Link>
                
                {/* Mobile Categories Dropdown */}
                <div>
                  <button
                    onClick={() => toggleDropdown('mobileCategories')}
                    className="w-full flex justify-between items-center py-2 px-2 hover:bg-gray-100 rounded"
                  >
                    <span>Categories</span>
                    {openDropdown === 'mobileCategories' ? (
                      <FaChevronUp />
                    ) : (
                      <FaChevronDown />
                    )}
                  </button>
                  
                  {openDropdown === 'mobileCategories' && (
                    <div className="pl-4">
                      {categories.map((category) => (
                        <Link
                          key={category.to}
                          to={category.to}
                          className="block py-2 px-2 hover:bg-gray-100 rounded"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {category.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                
                <Link
                  to="/contact"
                  className="block py-2 px-2 hover:bg-gray-100 rounded"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </Link>
                
                <div className="border-t my-2"></div>
                
                {user ? (
                  <>
                    <Link
                      to="/account"
                      className="block py-2 px-2 hover:bg-gray-100 rounded flex items-center"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <FaUser className="mr-2" /> Account
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="w-full text-left py-2 px-2 hover:bg-gray-100 rounded text-red-600"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    className="block py-2 px-2 hover:bg-gray-100 rounded flex items-center"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <FaSignInAlt className="mr-2" /> Login / Register
                  </Link>
                )}
                
                <button className="w-full text-left py-2 px-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md mt-2">
                  Become a Seller
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;