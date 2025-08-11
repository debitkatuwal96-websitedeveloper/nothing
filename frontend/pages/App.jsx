// src/App.jsx
// import React, { useState, useEffect } from 'react';
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
// import Sidebar from './components/Sidebar';
import Home from './pages/Home';
// import Products from './pages/Products';
// import Category from './pages/Category';
// import Deals from './pages/Deals';
// import Profile from './pages/Profile';
// import Orders from './pages/Orders';
// import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Cart from './pages/Cart';
// import SearchResults from './pages/SearchResults';

function App() {
  // const [sidebarOpen, setSidebarOpen] = useState(false);
  // const [categories, setCategories] = useState([]);

  // useEffect(() => {
  //   fetch('/api/categories')
  //     .then(res => res.json())
  //     .then(data => setCategories(data))
  //     .catch(console.error);
  // }, []);

  return (
    // <AuthProvider>
      <BrowserRouter>
        {/* <Navbar
          onSidebarOpen={() => setSidebarOpen(true)}
          categories={categories}
        />
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          categories={categories}
        /> */}

        <main className="pt-16 max-w-7xl mx-auto p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* <Route path="/products/:filter" element={<Products />} /> */}
            {/* <Route path="/category/:slug" element={<Category />} /> */}
            {/* <Route path="/search" element={<SearchResults />} /> */}
            {/* <Route path="/deals" element={<Deals />} /> */}
            {/* <Route path="/profile" element={<Profile />} /> */}
            {/* <Route path="/orders" element={<Orders />} /> */}
            {/* <Route path="/admin/dashboard" element={<AdminDashboard />} /> */}
            <Route path="/login" element={<Login />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </main>
      </BrowserRouter>
    {/* </AuthProvider> */}
  );
}

export default App;
