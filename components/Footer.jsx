import React from 'react';
import './Footer.css';
import Caro from '../pages/Caro';
import CompanyInfo from './CompanyInfo';

const Footer = () => {
  return (
    <footer className="carts-point-footer">
      {/* TOP SECTION */}
      <div className="footer-top animate-slide-up">
        <div className="footer-section">
          <h3 className="section-title animate-fade-in-up">ONLINE SHOPPING</h3>
          <ul className="footer-links">
            <li><a href="#" className="link-hover">Men</a></li>
            <li><a href="#" className="link-hover">Women</a></li>
            <li><a href="#" className="link-hover">Kids</a></li>
            <li><a href="#" className="link-hover">Home</a></li>
            <li><a href="#" className="link-hover">Beauty</a></li>
            <li><a href="#" className="link-hover">Genz</a></li>
            <li><a href="#" className="link-hover">Gift Cards</a></li>
            <li><a href="#" className="link-hover">CartsPoint Insider</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="section-title animate-fade-in-up" style={{animationDelay: '0.1s'}}>USEFUL LINKS</h3>
          <ul className="footer-links">
            <li><a href="#" className="link-hover">Blog</a></li>
            <li><a href="#" className="link-hover">Careers</a></li>
            <li><a href="#" className="link-hover">Site Map</a></li>
            <li><a href="#" className="link-hover">Corporate Info</a></li>
            <li><a href="#" className="link-hover">Whitehat</a></li>
            <li><a href="#" className="link-hover">Cleartrip</a></li>
            <li><a href="#" className="link-hover">CartsPoint Global</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="section-title animate-fade-in-up" style={{animationDelay: '0.2s'}}>CUSTOMER POLICIES</h3>
          <ul className="footer-links">
            <li><a href="#" className="link-hover">Contact Us</a></li>
            <li><a href="#" className="link-hover">FAQ</a></li>
            <li><a href="#" className="link-hover">T&C</a></li>
            <li><a href="#" className="link-hover">Terms Of Use</a></li>
            <li><a href="#" className="link-hover">Track Orders</a></li>
            <li><a href="#" className="link-hover">Shipping</a></li>
            <li><a href="#" className="link-hover">Returns</a></li>
            <li><a href="#" className="link-hover">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      {/* SOCIAL & APP SECTION */}
      <div className="footer-middle animate-slide-up" style={{animationDelay: '0.3s'}}>
        <div className="app-section">
          <h4>EXPERIENCE CARTSPOINT APP</h4>
          <div className="app-buttons">
            <a href="#" className="app-btn android animate-bounce">
              <svg viewBox="0 0 24 24" className="app-icon">📱</svg>
              <span>Android</span>
            </a>
            <a href="#" className="app-btn ios animate-bounce" style={{animationDelay: '0.2s'}}>
              <svg viewBox="0 0 24 24" className="app-icon">📱</svg>
              <span>IOS</span>
            </a>
          </div>
        </div>

        <div className="social-section">
          <h4>KEEP IN TOUCH</h4>
          <div className="social-icons">
            <a href="#" className="social-link animate-pulse">📘</a>
            <a href="#" className="social-link animate-pulse" style={{animationDelay: '0.1s'}}>🐦</a>
            <a href="#" className="social-link animate-pulse" style={{animationDelay: '0.2s'}}>📺</a>
            <a href="#" className="social-link animate-pulse" style={{animationDelay: '0.3s'}}>📷</a>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="footer-bottom animate-slide-up" style={{animationDelay: '0.4s'}}>
        <div className="bottom-content">
          <div className="guarantee">
            <span className="guarantee-text animate-glow p-3 m-2" style={{border:"3px ridge white"}}>100% ORIGINAL guarantee</span>
            <span className="guarantee-text animate-glow p-3 m-2" style={{animationDelay: '0.1s',border:"3px ridge white"}}>14 days returns</span>
          </div>
          
          <div className="popular-searches">
            <h4>POPULAR SEARCHES</h4>
            <div className="search-tags">
              <span className="tag animate-float">Makeup</span>
              <span className="tag animate-float" style={{animationDelay: '0.1s'}}>T-Shirts</span>
              <span className="tag animate-float" style={{animationDelay: '0.2s'}}>Sneakers</span>
              <span className="tag animate-float" style={{animationDelay: '0.3s'}}>Handbags</span>
              <span className="tag animate-float" style={{animationDelay: '0.4s'}}>Watches</span>
            </div>
          </div>
        </div>

        <div className="legal-section">
          <p>© 2026 CartsPoint.com. All rights reserved.</p>
          <p className="contact-link"><a href="#">Contact Us</a></p>
          <CompanyInfo/>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
