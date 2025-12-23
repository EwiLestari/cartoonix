import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-gray-400">
          <p>© 2024 Cartoonix. All rights reserved.</p>
          <p className="text-sm mt-2">Made for React Project 2025</p>
          <div className="mt-4 space-x-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <Link to="/movies" className="hover:text-white">Movies</Link>
            <Link to="/login" className="hover:text-white">Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;