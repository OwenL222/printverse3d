import { useState } from 'react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('home')

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <h2>PrintVerse3D</h2>
          </div>
          <div className="nav-menu">
            <button 
              className={activeTab === 'home' ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab('home')}
            >
              Home
            </button>
            <button 
              className={activeTab === 'services' ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab('services')}
            >
              Services
            </button>
            <button 
              className={activeTab === 'gallery' ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab('gallery')}
            >
              Gallery
            </button>
            <button 
              className={activeTab === 'pricing' ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab('pricing')}
            >
              Pricing
            </button>
            <button 
              className={activeTab === 'contact' ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab('contact')}
            >
              Contact
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {activeTab === 'home' && <HomePage />}
        {activeTab === 'services' && <ServicesPage />}
        {activeTab === 'gallery' && <GalleryPage />}
        {activeTab === 'pricing' && <PricingPage />}
        {activeTab === 'contact' && <ContactPage />}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2024 PrintVerse3D. Bringing your ideas to life, one layer at a time.</p>
        </div>
      </footer>
    </div>
  )
}

// Home Page Component
function HomePage() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to PrintVerse3D</h1>
          <p>Transform your digital designs into stunning 3D reality</p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Get Started</button>
            <button className="btn btn-secondary">View Gallery</button>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose PrintVerse3D?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🖨️</div>
              <h3>High-Quality Printing</h3>
              <p>Professional-grade 3D printers with precision down to 0.1mm</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Fast Turnaround</h3>
              <p>Quick delivery with most orders completed within 3-5 business days</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Multiple Materials</h3>
              <p>PLA, ABS, PETG, TPU, and specialty materials available</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💡</div>
              <h3>Design Support</h3>
              <p>Expert help with 3D modeling and design optimization</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Services Page Component
function ServicesPage() {
  return (
    <div className="services-page">
      <div className="container">
        <h1>Our 3D Printing Services</h1>
        <div className="services-grid">
          <div className="service-card">
            <h3>Prototyping</h3>
            <p>Rapid prototyping for product development and testing</p>
            <ul>
              <li>Concept validation</li>
              <li>Design iteration</li>
              <li>Functional testing</li>
            </ul>
          </div>
          <div className="service-card">
            <h3>Custom Parts</h3>
            <p>One-off custom parts for repairs and unique applications</p>
            <ul>
              <li>Replacement parts</li>
              <li>Custom brackets</li>
              <li>Specialized tools</li>
            </ul>
          </div>
          <div className="service-card">
            <h3>Art & Sculptures</h3>
            <p>Creative 3D printed art pieces and decorative items</p>
            <ul>
              <li>Miniatures</li>
              <li>Decorative objects</li>
              <li>Artistic sculptures</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

// Gallery Page Component
function GalleryPage() {
  const sampleProjects = [
    { name: "Mechanical Gear", material: "PLA", size: "50mm" },
    { name: "Architectural Model", material: "ABS", size: "200mm" },
    { name: "Phone Case", material: "TPU", size: "150mm" },
    { name: "Miniature Figure", material: "PLA", size: "30mm" },
    { name: "Custom Bracket", material: "PETG", size: "80mm" },
    { name: "Decorative Vase", material: "PLA", size: "120mm" }
  ]

  return (
    <div className="gallery-page">
      <div className="container">
        <h1>Project Gallery</h1>
        <p>Explore our recent 3D printing projects</p>
        <div className="gallery-grid">
          {sampleProjects.map((project, index) => (
            <div key={index} className="gallery-item">
              <div className="project-placeholder">
                <div className="project-icon">📦</div>
              </div>
              <h3>{project.name}</h3>
              <p>Material: {project.material}</p>
              <p>Size: {project.size}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Pricing Page Component
function PricingPage() {
  return (
    <div className="pricing-page">
      <div className="container">
        <h1>Pricing Calculator</h1>
        <div className="pricing-calculator">
          <div className="calculator-form">
            <div className="form-group">
              <label>Material:</label>
              <select>
                <option value="pla">PLA - $0.10/g</option>
                <option value="abs">ABS - $0.12/g</option>
                <option value="petg">PETG - $0.15/g</option>
                <option value="tpu">TPU - $0.20/g</option>
              </select>
            </div>
            <div className="form-group">
              <label>Estimated Weight (grams):</label>
              <input type="number" placeholder="Enter weight" />
            </div>
            <div className="form-group">
              <label>Print Time (hours):</label>
              <input type="number" placeholder="Enter hours" />
            </div>
            <button className="btn btn-primary">Calculate Price</button>
          </div>
          <div className="price-display">
            <h3>Estimated Cost</h3>
            <div className="price-breakdown">
              <p>Material: $0.00</p>
              <p>Print Time: $0.00</p>
              <p>Setup Fee: $5.00</p>
              <hr />
              <p className="total">Total: $5.00</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Contact Page Component
function ContactPage() {
  return (
    <div className="contact-page">
      <div className="container">
        <h1>Get In Touch</h1>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>📧 Email: info@printverse3d.co</p>
            <p>📞 Phone: (555) 123-4567</p>
            <p>📍 Address: 123 Print Street, Tech City, TC 12345</p>
            <p>🕒 Hours: Mon-Fri 9AM-6PM, Sat 10AM-4PM</p>
          </div>
          <div className="contact-form">
            <h3>Send us a message</h3>
            <form>
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
              <textarea placeholder="Your Message" rows="5"></textarea>
              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
