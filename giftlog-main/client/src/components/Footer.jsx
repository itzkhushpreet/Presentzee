import React from 'react';
import { Link } from 'react-router-dom';
import { FaGift, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <FaGift className="text-3xl text-primary-500" />
              <span className="text-2xl font-bold">GiftLog</span>
            </div>
            <p className="text-gray-400">
              Your smart gifting and creator monetization platform. Discover perfect gifts for every occasion.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/category/age/adults" className="text-gray-400 hover:text-white transition-colors">
                  Browse Gifts
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-gray-400 hover:text-white transition-colors">
                  Become a Creator
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Popular Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/category/occasion/birthday" className="text-gray-400 hover:text-white transition-colors">
                  Birthday Gifts
                </Link>
              </li>
              <li>
                <Link to="/category/occasion/anniversary" className="text-gray-400 hover:text-white transition-colors">
                  Anniversary Gifts
                </Link>
              </li>
              <li>
                <Link to="/category/relationship/partner" className="text-gray-400 hover:text-white transition-colors">
                  Gifts for Partner
                </Link>
              </li>
              <li>
                <Link to="/category/relationship/parents" className="text-gray-400 hover:text-white transition-colors">
                  Gifts for Parents
                </Link>
              </li>
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaFacebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaTwitter size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaInstagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaLinkedin size={24} />
              </a>
            </div>
            <p className="text-gray-400 text-sm">
              Email: thekhushpreetk@gmail.com<br />
              Phone: +91 7009052227
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} GiftLog. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
