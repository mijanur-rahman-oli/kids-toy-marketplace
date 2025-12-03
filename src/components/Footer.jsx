import React from 'react';
import { Link } from 'react-router';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-purple-900 via-purple-800 to-pink-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h2 className="text-3xl font-bold mb-4 text-pink-300">ToyTopia</h2>
            <p className="text-purple-200 mb-4 leading-relaxed">
              Your trusted destination for safe, educational, and fun toys that spark imagination and creativity in children.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-purple-700 hover:bg-pink-500 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                aria-label="Facebook"
              >
                <FaFacebook size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-purple-700 hover:bg-pink-500 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                aria-label="Twitter"
              >
                <FaTwitter size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-purple-700 hover:bg-pink-500 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                aria-label="Instagram"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-purple-700 hover:bg-pink-500 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                aria-label="YouTube"
              >
                <FaYoutube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-pink-300">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-purple-200 hover:text-pink-300 transition-colors duration-200 flex items-center gap-2">
                  <span className="text-pink-400">›</span> Home
                </Link>
              </li>
              <li>
                <Link to="/all-toys" className="text-purple-200 hover:text-pink-300 transition-colors duration-200 flex items-center gap-2">
                  <span className="text-pink-400">›</span> All Toys
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-purple-200 hover:text-pink-300 transition-colors duration-200 flex items-center gap-2">
                  <span className="text-pink-400">›</span> About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-purple-200 hover:text-pink-300 transition-colors duration-200 flex items-center gap-2">
                  <span className="text-pink-400">›</span> Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-purple-200 hover:text-pink-300 transition-colors duration-200 flex items-center gap-2">
                  <span className="text-pink-400">›</span> Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-pink-300">Customer Service</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/shipping" className="text-purple-200 hover:text-pink-300 transition-colors duration-200 flex items-center gap-2">
                  <span className="text-pink-400">›</span> Shipping Info
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-purple-200 hover:text-pink-300 transition-colors duration-200 flex items-center gap-2">
                  <span className="text-pink-400">›</span> Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-purple-200 hover:text-pink-300 transition-colors duration-200 flex items-center gap-2">
                  <span className="text-pink-400">›</span> FAQs
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-purple-200 hover:text-pink-300 transition-colors duration-200 flex items-center gap-2">
                  <span className="text-pink-400">›</span> Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-purple-200 hover:text-pink-300 transition-colors duration-200 flex items-center gap-2">
                  <span className="text-pink-400">›</span> Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-pink-300">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-pink-400 mt-1 flex-shrink-0" size={18} />
                <span className="text-purple-200">
                  123 Zindabazar<br />
                  Sylhet Sadar
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-pink-400 flex-shrink-0" size={18} />
                <a href="tel:+1234567890" className="text-purple-200 hover:text-pink-300 transition-colors">
                  +8801779933459
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-pink-400 flex-shrink-0" size={18} />
                <a href="mailto:support@toytopia.com" className="text-purple-200 hover:text-pink-300 transition-colors">
                  support@toytopia.com
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-sm text-purple-200">
                <span className="font-semibold">Business Hours:</span><br />
                Mon - Fri: 9AM - 6PM<br />
                Sat - Sun: 10AM - 4PM
              </p>
            </div>
          </div>
        </div>
      </div>

     
    </footer>
  );
};

export default Footer;