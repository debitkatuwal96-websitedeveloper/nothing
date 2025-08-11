// src/components/Sidebar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaTimes, FaShoppingCart } from "react-icons/fa";
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, onClose, links, categories }) => {
  const { user, logout } = useAuth();

  return (
    <div
      className={`fixed inset-0 bg-black bg-opacity-40 z-40 transform ${
        isOpen ? "translate-x-0" : "translate-x-full"
      } transition-transform duration-300`}
    >
      <div className="absolute right-0 w-64 bg-white h-full shadow-lg p-4">
        <button onClick={onClose} className="text-xl mb-4"><FaTimes /></button>

        <nav className="flex flex-col gap-4">
          <Link to="/" onClick={onClose}>Home</Link>

          <div>
            <h3 className="font-bold">Categories</h3>
            {categories.map(cat => (
              <Link key={cat.id} to={`/category/${cat.slug}`} onClick={onClose} className="block pl-2">
                {cat.name}
              </Link>
            ))}
          </div>

          <Link to="/deals" onClick={onClose}>Deals</Link>

          {user ? (
            <>
              <Link to="/profile" onClick={onClose}>Profile</Link>
              <Link to="/orders" onClick={onClose}>Orders</Link>
              {user.isAdmin && <Link to="/admin/dashboard" onClick={onClose}>Admin</Link>}
              <button onClick={() => { logout(); onClose(); }} className="text-red-600">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" onClick={onClose}>Login</Link>
          )}

          <Link to="/cart" className="flex items-center gap-1" onClick={onClose}>
            <FaShoppingCart /> Cart
          </Link>
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
