import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { AnimatePresence, motion } from 'framer-motion';
import { 
  FaUser, 
  FaShoppingCart, 
  FaSignInAlt, 
  FaSignOutAlt, 
  FaThLarge,
  FaSearch,                                                                                                                          
  FaBars,
  FaTimes,
  FaChevronDown,
  FaChevronUp,
  FaHome,
  FaInfoCircle,
  FaPhone,
  FaStar,
  FaTruck,
  FaQuestionCircle
} from "react-icons/fa";
import { MdOutlineCategory, MdDashboard } from "react-icons/md";
import { BsFillTagsFill, BsGridFill } from "react-icons/bs";
import { IoMdHelpBuoy } from "react-icons/io";
import { RiAccountPinCircleFill } from "react-icons/ri";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  // Track scroll for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = (menu) => {
    setExpandedMenu(expandedMenu === menu ? null : menu);
  };

  const handleDropdownToggle = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  // Navigation links data
  const navLinks = {
    products: {
      label: "Products",
      icon: <FaThLarge className="mr-1" />,
      items: [
        { label: "Men's Fashion", to: "/products/men", icon: "👔" },
        { label: "Women's Fashion", to: "/products/women", icon: "👗" },
        { label: "Electronics", to: "/products/electronics", icon: "📱" },
        { label: "Home & Kitchen", to: "/products/home", icon: "🏠" },
        { label: "Beauty Products", to: "/products/beauty", icon: "💄" },
        { label: "Sports & Outdoors", to: "/products/sports", icon: "⚽" },
        { label: "Toys & Games", to: "/products/toys", icon: "🎮" },
      ]
    },
    categories: {
      label: "Categories",
      icon: <MdOutlineCategory className="mr-1" />,
      items: [
        { label: "Clothing", to: "/category/clothing", icon: "👕" },
        { label: "Electronics", to: "/category/electronics", icon: "💻" },
        { label: "Books", to: "/category/books", icon: "📚" },
        { label: "Sports", to: "/category/sports", icon: "⚽" },
        { label: "Home Decor", to: "/category/home-decor", icon: "🛋️" },
        { label: "Health & Wellness", to: "/category/health", icon: "💊" },
      ]
    },
    account: {
      label: user?.name || "Account",
      icon: <RiAccountPinCircleFill className="mr-1" />,
      items: [
        { label: "Profile", to: "/profile", icon: "👤" },
        { label: "Orders", to: "/orders", icon: "📦" },
        { label: "Wishlist", to: "/wishlist", icon: "❤️" },
        { label: "Settings", to: "/settings", icon: "⚙️" },
        { label: "Addresses", to: "/addresses", icon: "🏠" },
        { label: "Payment Methods", to: "/payments", icon: "💳" },
      ]
    },
    admin: {
      label: "Admin",
      icon: <MdDashboard className="mr-1 text-red-500" />,
      items: [
        { label: "Dashboard", to: "/admin/dashboard", icon: "📊" },
        { label: "Products", to: "/admin/products", icon: "🛍️" },
        { label: "Orders", to: "/admin/orders", icon: "📝" },
        { label: "Users", to: "/admin/users", icon: "👥" },
        { label: "Analytics", to: "/admin/analytics", icon: "📈" },
        { label: "Settings", to: "/admin/settings", icon: "⚙️" },
      ]
    },
    help: {
      label: "Help",
      icon: <IoMdHelpBuoy className="mr-1" />,
      items: [
        { label: "FAQs", to: "/faqs", icon: "❓" },
        { label: "Contact Us", to: "/contact", icon: "📞" },
        { label: "Shipping Info", to: "/shipping", icon: "🚚" },
        { label: "Returns", to: "/returns", icon: "🔄" },
        { label: "Track Order", to: "/track-order", icon: "📍" },
      ]
    }
  };

  const mainLinks = [
    { label: "Home", to: "/", icon: <FaHome /> },
    { label: "Deals", to: "/deals", icon: <BsFillTagsFill /> },
    { label: "New Arrivals", to: "/new-arrivals", icon: <FaStar /> },
    { label: "About Us", to: "/about", icon: <FaInfoCircle /> },
    { label: "Contact", to: "/contact", icon: <FaPhone /> },
    { label: "Shipping", to: "/shipping", icon: <FaTruck /> }
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-blue-600 text-white text-sm py-1 px-4 text-center">
        Free shipping on orders over रु 500 | Use code Hamro Gaighat for 10% off
      </div>
      
      {/* Main Navbar */}
      <nav className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-0' : 'bg-white/95 backdrop-blur-sm py-0'}`}>
        <div className="max-w-7xl mx-auto px-4">
          {/* Top Bar */}
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="text-2xl font-bold text-blue-600 flex items-center">
             <img src="data:image/png;base64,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" alt="Your Brand" className="h-15 w-auto" />
              <span className="hidden sm:inline">BAZAARLY</span>
            </Link>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 mx-6 max-w-xl">
              <form
                onSubmit={e => {
                  e.preventDefault();
                  navigate(`/search?q=${searchQuery}`);
                }}
                className="relative w-full"
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search for products..."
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

            {/* Desktop Icons */}
            <div className="hidden md:flex items-center space-x-4">
              <Dropdown 
                label="Help" 
                icon={<IoMdHelpBuoy />}
                links={navLinks.help.items}
                position="right"
              />
              
              {user ? (
                <>
                  <Dropdown 
                    label={user.name || "Account"} 
                    icon={<RiAccountPinCircleFill />}
                    links={navLinks.account.items}
                    position="right"
                  />
                  
                  {user.isAdmin && (
                    <Dropdown 
                      label="Admin" 
                      icon={<MdDashboard className="text-red-500" />}
                      links={navLinks.admin.items}
                      position="right"
                    />
                  )}
                  
                  <button 
                    onClick={logout} 
                    className="flex items-center gap-1 hover:text-red-600 transition-colors"
                    aria-label="Logout"
                  >
                    <FaSignOutAlt />
                  </button>
                </>
              ) : (
                <Link 
                  to="/login" 
                  className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                  aria-label="Login"
                >
                  <FaSignInAlt />
                </Link>
              )}
              
              <Link 
                to="/cart" 
                className="flex items-center gap-1 hover:text-blue-600 transition-colors relative"
                aria-label="Cart"
              >
                <FaShoppingCart size={18} />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  3
                </span>
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <div className="md:hidden flex items-center space-x-4">
              <Link 
                to="/cart" 
                className="flex items-center gap-1 hover:text-blue-600 transition-colors relative"
                aria-label="Cart"
              >
                <FaShoppingCart size={18} />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  3
                </span>
              </Link>
              
              <button 
                onClick={() => setMobileOpen(!mobileOpen)}
                className="text-gray-700 hover:text-blue-600"
                aria-label="Menu"
              >
                {mobileOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
              </button>
            </div>
          </div>

          {/* Secondary Desktop Nav */}
          <div className="hidden md:flex justify-between items-center py-2 border-t">
            <div className="flex space-x-1">
              {mainLinks.slice(0, 4).map((link) => (
                <Link 
                  key={link.to}
                  to={link.to} 
                  className="py-2 px-3 hover:bg-blue-50 hover:text-blue-600 rounded transition-colors font-medium flex items-center"
                >
                  {link.icon && <span className="mr-1">{link.icon}</span>}
                  {link.label}
                </Link>
              ))}
              
              <Dropdown 
                label={navLinks.products.label}
                icon={navLinks.products.icon}
                links={navLinks.products.items}
              />
              
              <Dropdown 
                label={navLinks.categories.label}
                icon={navLinks.categories.icon}
                links={navLinks.categories.items}
              />
            </div>
            
            <div className="flex space-x-1">
              {mainLinks.slice(4).map((link) => (
                <Link 
                  key={link.to}
                  to={link.to} 
                  className="py-2 px-3 hover:bg-blue-50 hover:text-blue-600 rounded transition-colors font-medium flex items-center"
                >
                  {link.icon && <span className="mr-1">{link.icon}</span>}
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Search - Only visible when menu is open */}
          {mobileOpen && (
            <div className="md:hidden my-3">
              <form
                onSubmit={e => {
                  e.preventDefault();
                  navigate(`/search?q=${searchQuery}`);
                  setMobileOpen(false);
                }}
                className="relative"
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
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
          )}
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-white overflow-hidden shadow-lg"
            >
              <div className="px-4 py-2 space-y-1">
                {mainLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="block py-3 px-2 hover:bg-blue-50 rounded transition-colors flex items-center"
                    onClick={() => setMobileOpen(false)}
                  >
                    <span className="mr-3 text-blue-500">{link.icon}</span>
                    {link.label}
                  </Link>
                ))}
                
                <div className="border-t my-1"></div>
                
                {/* Products Dropdown */}
                <div>
                  <button 
                    onClick={() => toggleMenu('products')}
                    className="w-full flex justify-between items-center py-3 px-2 hover:bg-blue-50 rounded transition-colors"
                  >
                    <span className="flex items-center">
                      <BsGridFill className="mr-3 text-blue-500" /> Products
                    </span>
                    {expandedMenu === 'products' ? <FaChevronUp /> : <FaChevronDown />}
                  </button>
                  {expandedMenu === 'products' && (
                    <div className="pl-10 space-y-1">
                      {navLinks.products.items.map((link) => (
                        <Link
                          key={link.to}
                          to={link.to}
                          className="block py-2 px-2 hover:bg-blue-50 rounded transition-colors flex items-center"
                          onClick={() => setMobileOpen(false)}
                        >
                          <span className="mr-2">{link.icon}</span> {link.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Categories Dropdown */}
                <div>
                  <button 
                    onClick={() => toggleMenu('categories')}
                    className="w-full flex justify-between items-center py-3 px-2 hover:bg-blue-50 rounded transition-colors"
                  >
                    <span className="flex items-center">
                      <MdOutlineCategory className="mr-3 text-blue-500" /> Categories
                    </span>
                    {expandedMenu === 'categories' ? <FaChevronUp /> : <FaChevronDown />}
                  </button>
                  {expandedMenu === 'categories' && (
                    <div className="pl-10 space-y-1">
                      {navLinks.categories.items.map((link) => (
                        <Link
                          key={link.to}
                          to={link.to}
                          className="block py-2 px-2 hover:bg-blue-50 rounded transition-colors flex items-center"
                          onClick={() => setMobileOpen(false)}
                        >
                          <span className="mr-2">{link.icon}</span> {link.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="border-t my-1"></div>
                
                {/* Help Dropdown */}
                <div>
                  <button 
                    onClick={() => toggleMenu('help')}
                    className="w-full flex justify-between items-center py-3 px-2 hover:bg-blue-50 rounded transition-colors"
                  >
                    <span className="flex items-center">
                      <IoMdHelpBuoy className="mr-3 text-blue-500" /> Help Center
                    </span>
                    {expandedMenu === 'help' ? <FaChevronUp /> : <FaChevronDown />}
                  </button>
                  {expandedMenu === 'help' && (
                    <div className="pl-10 space-y-1">
                      {navLinks.help.items.map((link) => (
                        <Link
                          key={link.to}
                          to={link.to}
                          className="block py-2 px-2 hover:bg-blue-50 rounded transition-colors flex items-center"
                          onClick={() => setMobileOpen(false)}
                        >
                          <span className="mr-2">{link.icon}</span> {link.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="border-t my-1"></div>
                
                {user ? (
                  <>
                    {/* Account Dropdown */}
                    <div>
                      <button 
                        onClick={() => toggleMenu('account')}
                        className="w-full flex justify-between items-center py-3 px-2 hover:bg-blue-50 rounded transition-colors"
                      >
                        <span className="flex items-center">
                          <RiAccountPinCircleFill className="mr-3 text-blue-500" /> My Account
                        </span>
                        {expandedMenu === 'account' ? <FaChevronUp /> : <FaChevronDown />}
                      </button>
                      {expandedMenu === 'account' && (
                        <div className="pl-10 space-y-1">
                          {navLinks.account.items.map((link) => (
                            <Link
                              key={link.to}
                              to={link.to}
                              className="block py-2 px-2 hover:bg-blue-50 rounded transition-colors flex items-center"
                              onClick={() => setMobileOpen(false)}
                            >
                              <span className="mr-2">{link.icon}</span> {link.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    {/* Admin Dropdown */}
                    {user.isAdmin && (
                      <div>
                        <button 
                          onClick={() => toggleMenu('admin')}
                          className="w-full flex justify-between items-center py-3 px-2 hover:bg-blue-50 rounded transition-colors"
                        >
                          <span className="flex items-center text-red-500">
                            <MdDashboard className="mr-3" /> Admin Panel
                          </span>
                          {expandedMenu === 'admin' ? <FaChevronUp /> : <FaChevronDown />}
                        </button>
                        {expandedMenu === 'admin' && (
                          <div className="pl-10 space-y-1">
                            {navLinks.admin.items.map((link) => (
                              <Link
                                key={link.to}
                                to={link.to}
                                className="block py-2 px-2 hover:bg-blue-50 rounded transition-colors flex items-center"
                                onClick={() => setMobileOpen(false)}
                              >
                                <span className="mr-2">{link.icon}</span> {link.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                    
                    <button 
                      onClick={() => {
                        logout();
                        setMobileOpen(false);
                      }}
                      className="w-full text-left py-3 px-2 hover:bg-red-50 rounded transition-colors flex items-center text-red-600"
                    >
                      <FaSignOutAlt className="mr-3" /> Logout
                    </button>
                  </>
                ) : (
                  <Link 
                    to="/login" 
                    className="block py-3 px-2 hover:bg-blue-50 rounded transition-colors flex items-center"
                    onClick={() => setMobileOpen(false)}
                  >
                    <FaSignInAlt className="mr-3 text-blue-500" /> Login / Register
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

const Dropdown = ({ label, icon, links, position = "left" }) => {
  const [open, setOpen] = useState(false);
  const [delayHandler, setDelayHandler] = useState(null);

  const handleMouseEnter = () => {
    clearTimeout(delayHandler);
    setOpen(true);
  };

  const handleMouseLeave = () => {
    const handler = setTimeout(() => {
      setOpen(false);
    }, 200);
    setDelayHandler(handler);
  };

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button 
        className={`flex items-center py-2 px-3 hover:text-blue-600 transition-colors font-medium ${open ? 'text-blue-600' : ''}`}
        onClick={() => setOpen(!open)}
      >
        {icon} {label}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className={`absolute ${position === 'right' ? 'right-0' : 'left-0'} top-full mt-1 bg-white shadow-xl rounded-md p-2 min-w-[220px] z-50 border border-gray-100`}
          >
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="block py-2 px-4 hover:bg-blue-50 rounded transition-colors flex items-center"
                onClick={() => setOpen(false)}
              >
                <span className="mr-2">{link.icon}</span> 
                <span>{link.label}</span>
                {link.hot && (
                  <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                    Hot
                  </span>
                )}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;