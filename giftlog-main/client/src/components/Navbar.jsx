import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { signOut } from 'firebase/auth';
import { auth } from '../config/firebase';
import { clearUser } from '../store/slices/authSlice';
import { FaGift, FaUser, FaHeart, FaBars, FaTimes, FaSignOutAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch(clearUser());
      toast.success('Logged out successfully');
      navigate('/');
    } catch (error) {
      toast.error('Error logging out');
    }
  };

  const categories = [
    { name: 'Age', items: ['Kids', 'Teens', 'Adults', 'Seniors'] },
    { name: 'Gender', items: ['Male', 'Female', 'Non-binary'] },
    { name: 'Relationship', items: ['Friends', 'Parents', 'Partner', 'Colleagues'] },
    { name: 'Occasion', items: ['Birthday', 'Anniversary', 'Valentine', 'Festival'] },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <FaGift className="text-3xl text-primary-600" />
            <span className="text-2xl font-bold text-gray-900">GiftLog</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Categories Dropdown */}
            <div className="relative group">
              <button className="text-gray-700 hover:text-primary-600 font-medium">
                Categories
              </button>
              <div className="absolute left-0 mt-2 w-screen max-w-4xl bg-white shadow-xl rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 p-6">
                <div className="grid grid-cols-4 gap-6">
                  {categories.map((category) => (
                    <div key={category.name}>
                      <h3 className="font-semibold text-gray-900 mb-3">{category.name}</h3>
                      <ul className="space-y-2">
                        {category.items.map((item) => (
                          <li key={item}>
                            <Link
                              to={`/category/${category.name.toLowerCase()}/${item.toLowerCase()}`}
                              className="text-gray-600 hover:text-primary-600 block"
                            >
                              {item}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {user ? (
              <>
                <Link to="/wishlist" className="text-gray-700 hover:text-primary-600 font-medium flex items-center space-x-1">
                  <FaHeart />
                  <span>Wishlist</span>
                </Link>

                {(user.role === 'Artist' || user.role === 'Admin') && (
                  <Link to="/artist/dashboard" className="text-gray-700 hover:text-primary-600 font-medium">
                    Dashboard
                  </Link>
                )}

                {user.role === 'Admin' && (
                  <Link to="/admin" className="text-gray-700 hover:text-primary-600 font-medium">
                    Admin Panel
                  </Link>
                )}

                <div className="relative group">
                  <button className="flex items-center space-x-2 text-gray-700 hover:text-primary-600">
                    <FaUser />
                    <span>{user.name || user.email}</span>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white shadow-xl rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                    >
                      <FaSignOutAlt />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-primary-600 font-medium">
                  Login
                </Link>
                <Link to="/register" className="btn-primary">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-700 hover:text-primary-600"
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-4">
            {categories.map((category) => (
              <div key={category.name}>
                <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                <ul className="pl-4 space-y-2">
                  {category.items.map((item) => (
                    <li key={item}>
                      <Link
                        to={`/category/${category.name.toLowerCase()}/${item.toLowerCase()}`}
                        className="text-gray-600 hover:text-primary-600 block"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {user ? (
              <>
                <Link
                  to="/wishlist"
                  className="block text-gray-700 hover:text-primary-600 font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Wishlist
                </Link>
                {(user.role === 'Artist' || user.role === 'Admin') && (
                  <Link
                    to="/artist/dashboard"
                    className="block text-gray-700 hover:text-primary-600 font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                )}
                {user.role === 'Admin' && (
                  <Link
                    to="/admin"
                    className="block text-gray-700 hover:text-primary-600 font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Admin Panel
                  </Link>
                )}
                <Link
                  to="/profile"
                  className="block text-gray-700 hover:text-primary-600 font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Profile
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left text-gray-700 hover:text-primary-600 font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block text-gray-700 hover:text-primary-600 font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block btn-primary text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
