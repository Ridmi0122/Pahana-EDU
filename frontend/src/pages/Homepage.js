import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star, Users, Shield, Truck, Phone, Mail, MapPin } from 'lucide-react';
import '../styles/globals.css';

const Homepage = () => {
  return (
    <div className="homepage">
      {/* Header */}
      <header className="homepage-header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <ShoppingBag size={32} />
              <span>BillingApp</span>
            </div>
            <nav className="nav-links">
              <Link to="/">Home</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/about">About</Link>
            </nav>
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-outline">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1>Modern Billing & Inventory Management</h1>
            <p>Streamline your business operations with our powerful, user-friendly billing application. Manage inventory, process orders, and track sales all in one place.</p>
            <div className="hero-buttons">
              <Link to="/register" className="btn btn-primary btn-large">Get Started</Link>
              <Link to="/contact" className="btn btn-outline btn-large">Learn More</Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-graphic">
              <ShoppingBag size={120} />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2>Why Choose Our Platform?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <ShoppingBag size={48} />
              </div>
              <h3>Easy Inventory Management</h3>
              <p>Track your products, manage stock levels, and get real-time updates on inventory status.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Users size={48} />
              </div>
              <h3>Customer Management</h3>
              <p>Store customer information, track purchase history, and build lasting relationships.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Shield size={48} />
              </div>
              <h3>Secure & Reliable</h3>
              <p>Your data is protected with enterprise-grade security and regular backups.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Truck size={48} />
              </div>
              <h3>Order Processing</h3>
              <p>Streamlined order management from cart to delivery with automated workflows.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="reviews-section">
        <div className="container">
          <h2>What Our Customers Say</h2>
          <div className="reviews-grid">
            <div className="review-card">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="#ffd700" color="#ffd700" />
                ))}
              </div>
              <p>"This billing system has transformed our business operations. Easy to use and incredibly efficient!"</p>
              <div className="reviewer">
                <strong>Sarah Johnson</strong>
                <span>Retail Store Owner</span>
              </div>
            </div>
            <div className="review-card">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="#ffd700" color="#ffd700" />
                ))}
              </div>
              <p>"The inventory management features are outstanding. We've reduced stock issues by 90%."</p>
              <div className="reviewer">
                <strong>Mike Chen</strong>
                <span>Restaurant Manager</span>
              </div>
            </div>
            <div className="review-card">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="#ffd700" color="#ffd700" />
                ))}
              </div>
              <p>"Customer support is excellent and the platform is very intuitive. Highly recommended!"</p>
              <div className="reviewer">
                <strong>Emma Davis</strong>
                <span>E-commerce Entrepreneur</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Join thousands of businesses already using our platform to streamline their operations.</p>
            <Link to="/register" className="btn btn-primary btn-large">Start Your Free Trial</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="homepage-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <ShoppingBag size={32} />
                <span>BillingApp</span>
              </div>
              <p>Modern billing and inventory management solution for businesses of all sizes.</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/register">Register</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact Info</h4>
              <div className="contact-item">
                <Phone size={16} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <Mail size={16} />
                <span>info@billingapp.com</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>123 Business St, City, State 12345</span>
              </div>
            </div>
            <div className="footer-section">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="#" className="social-link">Facebook</a>
                <a href="#" className="social-link">Twitter</a>
                <a href="#" className="social-link">LinkedIn</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 BillingApp. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
