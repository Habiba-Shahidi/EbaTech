import React from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaUserCircle } from 'react-icons/fa';

const NavBar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold text-bs-blue">
            EbaTech
          </Link>
          <div className="hidden md:flex space-x-4">
          <Link to="/" className="text-gray-600 hover:text-bs-orange">Home</Link>
            <Link to="/about" className="text-gray-600 hover:text-bs-orange">About</Link>
            <Link to="/services" className="text-gray-600 hover:text-bs-orange">Services</Link>
            <Link to="/industries" className="text-gray-600 hover:text-bs-orange">Industries</Link>
            <Link to="/careers" className="text-gray-600 hover:text-bs-orange">Careers</Link>
            <Link to="/contact" className="text-gray-600 hover:text-bs-orange">Contact</Link>
          </div>
          <div className="flex items-center space-x-4">
            <FaSearch className="text-gray-600 hover:text-bs-orange cursor-pointer" />
            <FaUserCircle className="text-gray-600 hover:text-bs-orange cursor-pointer" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;