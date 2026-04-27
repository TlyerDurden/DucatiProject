import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Navbar */}
      <nav className="home-navbar">
        <div className="nav-left">
          <div className="logo-container">
            <img src="/ducati-logo.png" alt="Ducati Logo" className="logo-image" />
            <span className="brand">DUCATI ACADEMY</span>
          </div>
        </div>
        <div className="nav-right">
          <button className="btn-nav" onClick={() => navigate('/login')}>
            LOGIN
          </button>
          <button className="btn-nav btn-signup" onClick={() => navigate('/signup')}>
            SIGN UP
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-gradient-1"></div>
          <div className="hero-gradient-2"></div>
          <div className="hero-particles"></div>
        </div>
        
        <div className="hero-content">
          <div className="hero-badge">
            <i className="fas fa-star"></i>
            <span>Join 50,000+ Riders Worldwide</span>
          </div>
          
          <h1 className="hero-title">
            Master the Art of <span className="highlight">Riding</span>
          </h1>
          
          <p className="hero-subtitle">
            Become a confident, skilled rider with our comprehensive training platform. Learn from industry experts, practice real-world scenarios, and track your progress with advanced analytics.
          </p>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="stat-icon">
                <i className="fas fa-book"></i>
              </div>
              <div className="stat-info">
                <div className="stat-number">150+</div>
                <div className="stat-label">Training Modules</div>
              </div>
            </div>
            <div className="hero-stat">
              <div className="stat-icon">
                <i className="fas fa-users"></i>
              </div>
              <div className="stat-info">
                <div className="stat-number">50K+</div>
                <div className="stat-label">Active Riders</div>
              </div>
            </div>
            <div className="hero-stat">
              <div className="stat-icon">
                <i className="fas fa-trophy"></i>
              </div>
              <div className="stat-info">
                <div className="stat-number">98%</div>
                <div className="stat-label">Success Rate</div>
              </div>
            </div>
          </div>

          <div className="hero-buttons">
            <button className="btn btn-primary btn-large" onClick={() => navigate('/signup')}>
              <i className="fas fa-rocket"></i>
              GET STARTED FREE
            </button>
            <button className="btn btn-secondary btn-large" onClick={() => navigate('/login')}>
              <i className="fas fa-sign-in-alt"></i>
              SIGN IN
            </button>
          </div>

          <div className="hero-features">
            <div className="feature-item">
              <i className="fas fa-check-circle"></i>
              <span>No credit card required</span>
            </div>
            <div className="feature-item">
              <i className="fas fa-check-circle"></i>
              <span>14-day free trial</span>
            </div>
            <div className="feature-item">
              <i className="fas fa-check-circle"></i>
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-image-placeholder">
            <i className="fas fa-motorcycle"></i>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2 className="section-title">Why Choose Ducati Academy?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-book"></i>
            </div>
            <h3>Training Sections</h3>
            <p>Comprehensive modules covering all aspects of motorcycle riding and safety.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-road"></i>
            </div>
            <h3>Real-World Situations</h3>
            <p>Practice handling real-world scenarios and emergency situations safely.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-vr-cardboard"></i>
            </div>
            <h3>VR Simulations</h3>
            <p>Immersive virtual reality training experiences for advanced riders.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-chart-line"></i>
            </div>
            <h3>Track Progress</h3>
            <p>Monitor your improvement with detailed analytics and performance metrics.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-trophy"></i>
            </div>
            <h3>Leaderboards</h3>
            <p>Compete with other riders and earn badges as you progress through levels.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-users"></i>
            </div>
            <h3>Community</h3>
            <p>Join a community of passionate riders and share your experiences.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stat-item">
          <div className="stat-number">50K+</div>
          <div className="stat-label">Active Riders</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">150+</div>
          <div className="stat-label">Training Modules</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">1M+</div>
          <div className="stat-label">Hours Trained</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">98%</div>
          <div className="stat-label">Satisfaction Rate</div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2 className="section-title">What Our Riders Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="stars">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </div>
            <p className="testimonial-text">
              "Ducati Academy transformed my riding skills. The VR simulations are incredibly realistic and helped me prepare for real-world challenges."
            </p>
            <p className="testimonial-author">- Marco Rossi</p>
          </div>

          <div className="testimonial-card">
            <div className="stars">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </div>
            <p className="testimonial-text">
              "The training modules are well-structured and easy to follow. I've improved my confidence on the road significantly."
            </p>
            <p className="testimonial-author">- Sarah Johnson</p>
          </div>

          <div className="testimonial-card">
            <div className="stars">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </div>
            <p className="testimonial-text">
              "Best investment I made for my riding journey. The community support and expert guidance are unmatched."
            </p>
            <p className="testimonial-author">- Alex Kumar</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready to Become a Better Rider?</h2>
        <p>Join thousands of riders already training with Ducati Academy</p>
        <button className="btn btn-primary btn-large" onClick={() => navigate('/signup')}>
          START YOUR JOURNEY NOW
        </button>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <h2 className="section-title">How It Works</h2>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Create Account</h3>
            <p>Sign up with your email and create your rider profile in seconds.</p>
          </div>
          <div className="step-arrow">
            <i className="fas fa-arrow-right"></i>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Choose Your Path</h3>
            <p>Select from beginner, intermediate, or advanced training modules.</p>
          </div>
          <div className="step-arrow">
            <i className="fas fa-arrow-right"></i>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Learn & Practice</h3>
            <p>Complete training sections, practice situations, and VR simulations.</p>
          </div>
          <div className="step-arrow">
            <i className="fas fa-arrow-right"></i>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Track Progress</h3>
            <p>Earn points, level up, and compete on the global leaderboard.</p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing">
        <h2 className="section-title">Simple, Transparent Pricing</h2>
        <div className="pricing-grid">
          <div className="pricing-card">
            <h3>Starter</h3>
            <div className="price">
              <span className="currency">$</span>
              <span className="amount">9</span>
              <span className="period">/month</span>
            </div>
            <ul className="features-list">
              <li><i className="fas fa-check"></i> Access to basic modules</li>
              <li><i className="fas fa-check"></i> Progress tracking</li>
              <li><i className="fas fa-check"></i> Community access</li>
              <li><i className="fas fa-times"></i> VR simulations</li>
              <li><i className="fas fa-times"></i> Expert support</li>
            </ul>
            <button className="btn btn-secondary" onClick={() => navigate('/signup')}>
              GET STARTED
            </button>
          </div>

          <div className="pricing-card featured">
            <div className="badge">MOST POPULAR</div>
            <h3>Professional</h3>
            <div className="price">
              <span className="currency">$</span>
              <span className="amount">29</span>
              <span className="period">/month</span>
            </div>
            <ul className="features-list">
              <li><i className="fas fa-check"></i> All Starter features</li>
              <li><i className="fas fa-check"></i> VR simulations</li>
              <li><i className="fas fa-check"></i> Advanced modules</li>
              <li><i className="fas fa-check"></i> Priority support</li>
              <li><i className="fas fa-times"></i> Personal coaching</li>
            </ul>
            <button className="btn btn-primary" onClick={() => navigate('/signup')}>
              GET STARTED
            </button>
          </div>

          <div className="pricing-card">
            <h3>Elite</h3>
            <div className="price">
              <span className="currency">$</span>
              <span className="amount">99</span>
              <span className="period">/month</span>
            </div>
            <ul className="features-list">
              <li><i className="fas fa-check"></i> All Professional features</li>
              <li><i className="fas fa-check"></i> Personal coaching</li>
              <li><i className="fas fa-check"></i> 1-on-1 sessions</li>
              <li><i className="fas fa-check"></i> Custom training plans</li>
              <li><i className="fas fa-check"></i> Lifetime access</li>
            </ul>
            <button className="btn btn-secondary" onClick={() => navigate('/signup')}>
              GET STARTED
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h4>Do I need a motorcycle to start?</h4>
            <p>No! Our training modules and VR simulations can be done without a motorcycle. However, we recommend practicing on a real bike for the best results.</p>
          </div>
          <div className="faq-item">
            <h4>What if I'm a complete beginner?</h4>
            <p>Perfect! We have beginner-friendly modules that start from the basics. Our instructors guide you through every step of the learning process.</p>
          </div>
          <div className="faq-item">
            <h4>Can I cancel my subscription anytime?</h4>
            <p>Yes! You can cancel your subscription at any time without any penalties or hidden charges. Your progress will be saved.</p>
          </div>
          <div className="faq-item">
            <h4>How long does it take to complete a module?</h4>
            <p>Most modules take 2-4 weeks to complete, depending on your pace. You can learn at your own speed with no time limits.</p>
          </div>
          <div className="faq-item">
            <h4>Is there a certificate upon completion?</h4>
            <p>Yes! Upon completing a training module, you'll receive a digital certificate that you can share on your profile.</p>
          </div>
          <div className="faq-item">
            <h4>Do you offer group training?</h4>
            <p>Yes! We offer group training sessions and community events. Check our events calendar for upcoming sessions.</p>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter">
        <h2>Stay Updated</h2>
        <p>Get the latest tips, training updates, and exclusive offers delivered to your inbox</p>
        <div className="newsletter-form">
          <input type="email" placeholder="Enter your email" />
          <button className="btn btn-primary">SUBSCRIBE</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#mission">Our Mission</a></li>
              <li><a href="#team">Our Team</a></li>
              <li><a href="#careers">Careers</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Learning</h4>
            <ul>
              <li><a href="#modules">Training Modules</a></li>
              <li><a href="#situations">Real Situations</a></li>
              <li><a href="#vr">VR Simulations</a></li>
              <li><a href="#blog">Blog</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Community</h4>
            <ul>
              <li><a href="#forum">Forum</a></li>
              <li><a href="#events">Events</a></li>
              <li><a href="#leaderboard">Leaderboard</a></li>
              <li><a href="#social">Social</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="#help">Help Center</a></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Ducati Academy. All rights reserved.</p>
          <div className="social-links">
            <a href="#facebook"><i className="fab fa-facebook"></i></a>
            <a href="#twitter"><i className="fab fa-twitter"></i></a>
            <a href="#instagram"><i className="fab fa-instagram"></i></a>
            <a href="#youtube"><i className="fab fa-youtube"></i></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
