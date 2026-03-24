import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-4 pb-3 mt-5">
      <div className="container">
        <div className="row">

          {/* About Section */}
          <div className="col-md-4 mb-3">
            <h5>MyWebsite</h5>
            <p>
              This is wher you get all cars from the best .
            </p>
          </div>

          {/* Links Section */}
          <div className="col-md-4 mb-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/about" className="text-white text-decoration-none">About</a></li>
              <li><a href="/contact" className="text-white text-decoration-none">Contact</a></li>
              <li><a href="/privacy" className="text-white text-decoration-none">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Social Media Section */}
          <div className="col-md-4 mb-3 text-md-end">
            <h5>Follow Us</h5>
            <a href="#" className="text-white me-3 fs-5">
              <i className="bi bi-facebook"></i>
            </a>
            <a href="#" className="text-white me-3 fs-5">
              <i className="bi bi-twitter"></i>
            </a>
            <a href="#" className="text-white me-3 fs-5">
              <i className="bi bi-instagram"></i>
            </a>
            <a href="#" className="text-white fs-5">
              <i className="bi bi-linkedin"></i>
            </a>
          </div>

        </div>

        {/* Bottom */}
        <div className="text-center mt-3 border-top pt-3">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} MyWebsite. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
