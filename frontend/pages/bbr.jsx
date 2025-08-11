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
  FaChevronUp
} from "react-icons/fa";
import { MdOutlineCategory } from "react-icons/md";
import { BsFillTagsFill } from "react-icons/bs";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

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

  const productLinks = [
    { label: "Men's Fashion", to: "/products/men", icon: "👔" },
    { label: "Women's Fashion", to: "/products/women", icon: "👗" },
    { label: "Electronics", to: "/products/electronics", icon: "📱" },
    { label: "Home & Kitchen", to: "/products/home", icon: "🏠" },
    { label: "Beauty Products", to: "/products/beauty", icon: "💄" },
  ];

  const categoryLinks = [
    { label: "Clothing", to: "/category/clothing", icon: "👕" },
    { label: "Electronics", to: "/category/electronics", icon: "💻" },
    { label: "Books", to: "/category/books", icon: "📚" },
    { label: "Sports", to: "/category/sports", icon: "⚽" },
  ];

  const accountLinks = [
    { label: "Profile", to: "/profile", icon: "👤" },
    { label: "Orders", to: "/orders", icon: "📦" },
    { label: "Wishlist", to: "/wishlist", icon: "❤️" },
    { label: "Settings", to: "/settings", icon: "⚙️" },
  ];

  const adminLinks = [
    { label: "Dashboard", to: "/admin/dashboard", icon: "📊" },
    { label: "Products", to: "/admin/products", icon: "🛍️" },
    { label: "Orders", to: "/admin/orders", icon: "📝" },
    { label: "Users", to: "/admin/users", icon: "👥" },
  ];

  return (
    <nav className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-2' : 'bg-white/95 backdrop-blur-sm py-3'}`}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Bar */}
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-blue-600 flex items-center">
            <span className="mr-2">🛒</span>
            <span className="hidden sm:inline">E-Shop</span>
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
            {user ? (
              <>
                <Dropdown 
                  label={user.name || "Account"} 
                  icon={<FaUser />}
                  links={accountLinks}
                />
                {user.isAdmin && (
                  <Dropdown 
                    label="Admin" 
                    icon={<FaUser className="text-red-500" />}
                    links={adminLinks}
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
              <FaShoppingCart />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                3
              </span>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center space-x-4">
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
        <div className="hidden md:flex justify-center mt-2 space-x-6">
          <Link to="/" className="py-2 px-3 hover:text-blue-600 transition-colors font-medium">Home</Link>
          
          <Dropdown 
            label="Products" 
            icon={<FaThLarge className="mr-1" />} 
            links={productLinks}
          />
          
          <Dropdown 
            label="Categories" 
            icon={<MdOutlineCategory className="mr-1" />} 
            links={categoryLinks}
          />
          
          <Link to="/deals" className="py-2 px-3 hover:text-blue-600 transition-colors font-medium flex items-center">
            <BsFillTagsFill className="mr-1" /> Deals
          </Link>
          
          <Link to="/new-arrivals" className="py-2 px-3 hover:text-blue-600 transition-colors font-medium">
            New Arrivals
          </Link>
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
            className="md:hidden bg-white overflow-hidden"
          >
            <div className="px-4 py-2 space-y-1 border-t">
              <Link 
                to="/" 
                className="block py-3 px-2 hover:bg-gray-100 rounded transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Home
              </Link>
              
              <div className="border-b"></div>
              
              <div>
                <button 
                  onClick={() => toggleMenu('products')}
                  className="w-full flex justify-between items-center py-3 px-2 hover:bg-gray-100 rounded transition-colors"
                >
                  <span className="flex items-center">
                    <FaThLarge className="mr-2" /> Products
                  </span>
                  {expandedMenu === 'products' ? <FaChevronUp /> : <FaChevronDown />}
                </button>
                {expandedMenu === 'products' && (
                  <div className="pl-6 space-y-1">
                    {productLinks.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className="block py-2 px-2 hover:bg-gray-100 rounded transition-colors flex items-center"
                        onClick={() => setMobileOpen(false)}
                      >
                        <span className="mr-2">{link.icon}</span> {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              
              <div>
                <button 
                  onClick={() => toggleMenu('categories')}
                  className="w-full flex justify-between items-center py-3 px-2 hover:bg-gray-100 rounded transition-colors"
                >
                  <span className="flex items-center">
                    <MdOutlineCategory className="mr-2" /> Categories
                  </span>
                  {expandedMenu === 'categories' ? <FaChevronUp /> : <FaChevronDown />}
                </button>
                {expandedMenu === 'categories' && (
                  <div className="pl-6 space-y-1">
                    {categoryLinks.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className="block py-2 px-2 hover:bg-gray-100 rounded transition-colors flex items-center"
                        onClick={() => setMobileOpen(false)}
                      >
                        <span className="mr-2">{link.icon}</span> {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              
              <Link 
                to="/deals" 
                className="block py-3 px-2 hover:bg-gray-100 rounded transition-colors flex items-center"
                onClick={() => setMobileOpen(false)}
              >
                <BsFillTagsFill className="mr-2" /> Deals
              </Link>
              
              <div className="border-b"></div>
              
              {user ? (
                <>
                  <div>
                    <button 
                      onClick={() => toggleMenu('account')}
                      className="w-full flex justify-between items-center py-3 px-2 hover:bg-gray-100 rounded transition-colors"
                    >
                      <span className="flex items-center">
                        <FaUser className="mr-2" /> My Account
                      </span>
                      {expandedMenu === 'account' ? <FaChevronUp /> : <FaChevronDown />}
                    </button>
                    {expandedMenu === 'account' && (
                      <div className="pl-6 space-y-1">
                        {accountLinks.map((link) => (
                          <Link
                            key={link.to}
                            to={link.to}
                            className="block py-2 px-2 hover:bg-gray-100 rounded transition-colors flex items-center"
                            onClick={() => setMobileOpen(false)}
                          >
                            <span className="mr-2">{link.icon}</span> {link.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  {user.isAdmin && (
                    <div>
                      <button 
                        onClick={() => toggleMenu('admin')}
                        className="w-full flex justify-between items-center py-3 px-2 hover:bg-gray-100 rounded transition-colors"
                      >
                        <span className="flex items-center text-red-500">
                          <FaUser className="mr-2" /> Admin
                        </span>
                        {expandedMenu === 'admin' ? <FaChevronUp /> : <FaChevronDown />}
                      </button>
                      {expandedMenu === 'admin' && (
                        <div className="pl-6 space-y-1">
                          {adminLinks.map((link) => (
                            <Link
                              key={link.to}
                              to={link.to}
                              className="block py-2 px-2 hover:bg-gray-100 rounded transition-colors flex items-center"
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
                    className="w-full text-left py-3 px-2 hover:bg-gray-100 rounded transition-colors flex items-center text-red-600"
                  >
                    <FaSignOutAlt className="mr-2" /> Logout
                  </button>
                </>
              ) : (
                <Link 
                  to="/login" 
                  className="block py-3 px-2 hover:bg-gray-100 rounded transition-colors flex items-center"
                  onClick={() => setMobileOpen(false)}
                >
                  <FaSignInAlt className="mr-2" /> Login
                </Link>
              )}
              
              <div className="border-b"></div>
              
              <Link 
                to="/cart" 
                className="block py-3 px-2 hover:bg-gray-100 rounded transition-colors flex items-center"
                onClick={() => setMobileOpen(false)}
              >
                <FaShoppingCart className="mr-2" /> Cart
                <span className="ml-auto bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  3
                </span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Dropdown = ({ label, icon, links }) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="flex items-center py-2 px-3 hover:text-blue-600 transition-colors font-medium">
        {icon} {label}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full left-0 bg-white shadow-lg rounded-md p-2 min-w-[200px] z-50 border border-gray-100"
          >
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="block py-2 px-4 hover:bg-gray-100 rounded transition-colors flex items-center"
              >
                <span className="mr-2">{link.icon}</span> {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;

















// import React, { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { AnimatePresence } from 'framer-motion';

// import { 
//   FaUser, 
//   FaShoppingCart, 
//   FaSignInAlt, 
//   FaSignOutAlt, 
//   FaThLarge,
//   FaSearch,                                                                                                                          
//   FaBars,
//   FaTimes,
//   FaChevronDown,
//   FaChevronUp
// } from "react-icons/fa";
// import { MdOutlineCategory } from "react-icons/md";
// import { BsFillTagsFill } from "react-icons/bs";

// const Navbar = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const [searchQuery, setSearchQuery] = useState('');
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [expandedMenu, setExpandedMenu] = useState(null);
//   const [isScrolled, setIsScrolled] = useState(false);

//   // Track scroll for navbar styling
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 10);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const toggleMenu = (menu) => {
//     setExpandedMenu(expandedMenu === menu ? null : menu);
//   };

//   const productLinks = [
//     { label: "Men's Fashion", to: "/products/men", icon: "👔" },
//     { label: "Women's Fashion", to: "/products/women", icon: "👗" },
//     { label: "Electronics", to: "/products/electronics", icon: "📱" },
//     { label: "Home & Kitchen", to: "/products/home", icon: "🏠" },
//     { label: "Beauty Products", to: "/products/beauty", icon: "💄" },
//   ];

//   const categoryLinks = [
//     { label: "Clothing", to: "/category/clothing", icon: "👕" },
//     { label: "Electronics", to: "/category/electronics", icon: "💻" },
//     { label: "Books", to: "/category/books", icon: "📚" },
//     { label: "Sports", to: "/category/sports", icon: "⚽" },
//   ];

//   const accountLinks = [
//     { label: "Profile", to: "/profile", icon: "👤" },
//     { label: "Orders", to: "/orders", icon: "📦" },
//     { label: "Wishlist", to: "/wishlist", icon: "❤️" },
//     { label: "Settings", to: "/settings", icon: "⚙️" },
//   ];

//   const adminLinks = [
//     { label: "Dashboard", to: "/admin/dashboard", icon: "📊" },
//     { label: "Products", to: "/admin/products", icon: "🛍️" },
//     { label: "Orders", to: "/admin/orders", icon: "📝" },
//     { label: "Users", to: "/admin/users", icon: "👥" },
//   ];

//   return (
//     <nav className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-2' : 'bg-white/95 backdrop-blur-sm py-3'}`}>
//       <div className="max-w-7xl mx-auto px-4">
//         {/* Top Bar */}
//         <div className="flex justify-between items-center">
//           {/* Logo */}
//           <Link to="/" className="text-2xl font-bold text-blue-600 flex items-center">
//             <span className="mr-2">🛒</span>
//             <span className="hidden sm:inline">E-Shop</span>
//           </Link>

//           {/* Search Bar - Desktop */}
//           <div className="hidden md:flex flex-1 mx-6 max-w-xl">
//             <form
//               onSubmit={e => {
//                 e.preventDefault();
//                 navigate(`/search?q=${searchQuery}`);
//               }}
//               className="relative w-full"
//             >
//               <input
//                 type="text"
//                 value={searchQuery}
//                 onChange={e => setSearchQuery(e.target.value)}
//                 placeholder="Search for products..."
//                 className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               />
//               <button 
//                 type="submit" 
//                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-600"
//               >
//                 <FaSearch />
//               </button>
//             </form>
//           </div>

//           {/* Desktop Icons */}
//           <div className="hidden md:flex items-center space-x-4">
//             {user ? (
//               <>
//                 <Dropdown 
//                   label={user.name || "Account"} 
//                   icon={<FaUser />}
//                   links={accountLinks}
//                 />
//                 {user.isAdmin && (
//                   <Dropdown 
//                     label="Admin" 
//                     icon={<FaUser className="text-red-500" />}
//                     links={adminLinks}
//                   />
//                 )}
//                 <button 
//                   onClick={logout} 
//                   className="flex items-center gap-1 hover:text-red-600 transition-colors"
//                   aria-label="Logout"
//                 >
//                   <FaSignOutAlt />
//                 </button>
//               </>
//             ) : (
//               <Link 
//                 to="/login" 
//                 className="flex items-center gap-1 hover:text-blue-600 transition-colors"
//                 aria-label="Login"
//               >
//                 <FaSignInAlt />
//               </Link>
//             )}
//             <Link 
//               to="/cart" 
//               className="flex items-center gap-1 hover:text-blue-600 transition-colors relative"
//               aria-label="Cart"
//             >
//               <FaShoppingCart />
//               <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
//                 3
//               </span>
//             </Link>
//           </div>

//           {/* Mobile Hamburger */}
//           <div className="md:hidden flex items-center space-x-4">
//             <button 
//               onClick={() => setMobileOpen(!mobileOpen)}
//               className="text-gray-700 hover:text-blue-600"
//               aria-label="Menu"
//             >
//               {mobileOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
//             </button>
//           </div>
//         </div>

//         {/* Secondary Desktop Nav */}
//         <div className="hidden md:flex justify-center mt-2 space-x-6">
//           <Link to="/" className="py-2 px-3 hover:text-blue-600 transition-colors font-medium">Home</Link>
          
//           <Dropdown 
//             label="Products" 
//             icon={<FaThLarge className="mr-1" />} 
//             links={productLinks}
//           />
          
//           <Dropdown 
//             label="Categories" 
//             icon={<MdOutlineCategory className="mr-1" />} 
//             links={categoryLinks}
//           />
          
//           <Link to="/deals" className="py-2 px-3 hover:text-blue-600 transition-colors font-medium flex items-center">
//             <BsFillTagsFill className="mr-1" /> Deals
//           </Link>
          
//           <Link to="/new-arrivals" className="py-2 px-3 hover:text-blue-600 transition-colors font-medium">
//             New Arrivals
//           </Link>
//         </div>

//         {/* Mobile Search - Only visible when menu is open */}
//         {mobileOpen && (
//           <div className="md:hidden my-3">
//             <form
//               onSubmit={e => {
//                 e.preventDefault();
//                 navigate(`/search?q=${searchQuery}`);
//                 setMobileOpen(false);
//               }}
//               className="relative"
//             >
//               <input
//                 type="text"
//                 value={searchQuery}
//                 onChange={e => setSearchQuery(e.target.value)}
//                 placeholder="Search products..."
//                 className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               />
//               <button 
//                 type="submit" 
//                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-600"
//               >
//                 <FaSearch />
//               </button>
//             </form>
//           </div>
//         )}
//       </div>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {mobileOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: 'auto' }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.3 }}
//             className="md:hidden bg-white overflow-hidden"
//           >
//             <div className="px-4 py-2 space-y-1 border-t">
//               <Link 
//                 to="/" 
//                 className="block py-3 px-2 hover:bg-gray-100 rounded transition-colors"
//                 onClick={() => setMobileOpen(false)}
//               >
//                 Home
//               </Link>
              
//               <div className="border-b"></div>
              
//               <div>
//                 <button 
//                   onClick={() => toggleMenu('products')}
//                   className="w-full flex justify-between items-center py-3 px-2 hover:bg-gray-100 rounded transition-colors"
//                 >
//                   <span className="flex items-center">
//                     <FaThLarge className="mr-2" /> Products
//                   </span>
//                   {expandedMenu === 'products' ? <FaChevronUp /> : <FaChevronDown />}
//                 </button>
//                 {expandedMenu === 'products' && (
//                   <div className="pl-6 space-y-1">
//                     {productLinks.map((link) => (
//                       <Link
//                         key={link.to}
//                         to={link.to}
//                         className="block py-2 px-2 hover:bg-gray-100 rounded transition-colors flex items-center"
//                         onClick={() => setMobileOpen(false)}
//                       >
//                         <span className="mr-2">{link.icon}</span> {link.label}
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </div>
              
//               <div>
//                 <button 
//                   onClick={() => toggleMenu('categories')}
//                   className="w-full flex justify-between items-center py-3 px-2 hover:bg-gray-100 rounded transition-colors"
//                 >
//                   <span className="flex items-center">
//                     <MdOutlineCategory className="mr-2" /> Categories
//                   </span>
//                   {expandedMenu === 'categories' ? <FaChevronUp /> : <FaChevronDown />}
//                 </button>
//                 {expandedMenu === 'categories' && (
//                   <div className="pl-6 space-y-1">
//                     {categoryLinks.map((link) => (
//                       <Link
//                         key={link.to}
//                         to={link.to}
//                         className="block py-2 px-2 hover:bg-gray-100 rounded transition-colors flex items-center"
//                         onClick={() => setMobileOpen(false)}
//                       >
//                         <span className="mr-2">{link.icon}</span> {link.label}
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </div>
              
//               <Link 
//                 to="/deals" 
//                 className="block py-3 px-2 hover:bg-gray-100 rounded transition-colors flex items-center"
//                 onClick={() => setMobileOpen(false)}
//               >
//                 <BsFillTagsFill className="mr-2" /> Deals
//               </Link>
              
//               <div className="border-b"></div>
              
//               {user ? (
//                 <>
//                   <div>
//                     <button 
//                       onClick={() => toggleMenu('account')}
//                       className="w-full flex justify-between items-center py-3 px-2 hover:bg-gray-100 rounded transition-colors"
//                     >
//                       <span className="flex items-center">
//                         <FaUser className="mr-2" /> My Account
//                       </span>
//                       {expandedMenu === 'account' ? <FaChevronUp /> : <FaChevronDown />}
//                     </button>
//                     {expandedMenu === 'account' && (
//                       <div className="pl-6 space-y-1">
//                         {accountLinks.map((link) => (
//                           <Link
//                             key={link.to}
//                             to={link.to}
//                             className="block py-2 px-2 hover:bg-gray-100 rounded transition-colors flex items-center"
//                             onClick={() => setMobileOpen(false)}
//                           >
//                             <span className="mr-2">{link.icon}</span> {link.label}
//                           </Link>
//                         ))}
//                       </div>
//                     )}
//                   </div>
                  
//                   {user.isAdmin && (
//                     <div>
//                       <button 
//                         onClick={() => toggleMenu('admin')}
//                         className="w-full flex justify-between items-center py-3 px-2 hover:bg-gray-100 rounded transition-colors"
//                       >
//                         <span className="flex items-center text-red-500">
//                           <FaUser className="mr-2" /> Admin
//                         </span>
//                         {expandedMenu === 'admin' ? <FaChevronUp /> : <FaChevronDown />}
//                       </button>
//                       {expandedMenu === 'admin' && (
//                         <div className="pl-6 space-y-1">
//                           {adminLinks.map((link) => (
//                             <Link
//                               key={link.to}
//                               to={link.to}
//                               className="block py-2 px-2 hover:bg-gray-100 rounded transition-colors flex items-center"
//                               onClick={() => setMobileOpen(false)}
//                             >
//                               <span className="mr-2">{link.icon}</span> {link.label}
//                             </Link>
//                           ))}
//                         </div>
//                       )}
//                     </div>
//                   )}
                  
//                   <button 
//                     onClick={() => {
//                       logout();
//                       setMobileOpen(false);
//                     }}
//                     className="w-full text-left py-3 px-2 hover:bg-gray-100 rounded transition-colors flex items-center text-red-600"
//                   >
//                     <FaSignOutAlt className="mr-2" /> Logout
//                   </button>
//                 </>
//               ) : (
//                 <Link 
//                   to="/login" 
//                   className="block py-3 px-2 hover:bg-gray-100 rounded transition-colors flex items-center"
//                   onClick={() => setMobileOpen(false)}
//                 >
//                   <FaSignInAlt className="mr-2" /> Login
//                 </Link>
//               )}
              
//               <div className="border-b"></div>
              
//               <Link 
//                 to="/cart" 
//                 className="block py-3 px-2 hover:bg-gray-100 rounded transition-colors flex items-center"
//                 onClick={() => setMobileOpen(false)}
//               >
//                 <FaShoppingCart className="mr-2" /> Cart
//                 <span className="ml-auto bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
//                   3
//                 </span>
//               </Link>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// };

// // Dropdown component remains the same as before
// const Dropdown = ({ label, icon, links }) => {
//   const [open, setOpen] = useState(false);

//   return (
//     <div
//       className="relative"
//       onMouseEnter={() => setOpen(true)}
//       onMouseLeave={() => setOpen(false)}
//     >
//       <button className="flex items-center py-2 px-3 hover:text-blue-600 transition-colors font-medium">
//         {icon} {label}
//       </button>
//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: 10 }}
//             className="absolute top-full left-0 bg-white shadow-lg rounded-md p-2 min-w-[200px] z-50 border border-gray-100"
//           >
//             {links.map((link) => (
//               <Link
//                 key={link.to}
//                 to={link.to}
//                 className="block py-2 px-4 hover:bg-gray-100 rounded transition-colors flex items-center"
//               >
//                 <span className="mr-2">{link.icon}</span> {link.label}
//               </Link>
//             ))}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default Navbar;