import { useState, useEffect } from 'react'
import './App.css'
import { API_URL } from './config'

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
        {activeTab === 'home' && <HomePage setActiveTab={setActiveTab} />}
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
function HomePage({ setActiveTab }) {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to PrintVerse3D</h1>
          <p>Transform your digital designs into stunning 3D reality</p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => setActiveTab('contact')}
            >
              Get Started
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => setActiveTab('gallery')}
            >
              View Gallery
            </button>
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
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_URL}/api/services`)
      .then(res => res.json())
      .then(data => {
        setServices(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching services:', err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="services-page">
        <div className="container">
          <h1>Our 3D Printing Services</h1>
          <p style={{ textAlign: 'center' }}>Loading services...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="services-page">
      <div className="container">
        <h1>Our 3D Printing Services</h1>
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <ul>
                {service.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <p style={{ marginTop: '1rem', fontWeight: 'bold', color: '#667eea' }}>
                Starting at ${service.starting_price.toFixed(2)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Gallery Page Component
function GalleryPage() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_URL}/api/projects`)
      .then(res => res.json())
      .then(data => {
        setProjects(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching projects:', err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="gallery-page">
        <div className="container">
          <h1>Project Gallery</h1>
          <p style={{ textAlign: 'center' }}>Loading projects...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="gallery-page">
      <div className="container">
        <h1>Project Gallery</h1>
        <p>Explore our recent 3D printing projects</p>
        <div className="gallery-grid">
          {projects.map((project) => (
            <div key={project.id} className="gallery-item">
              <div className="project-placeholder">
                <div className="project-icon">📦</div>
              </div>
              <h3>{project.name}</h3>
              <p>Material: {project.material}</p>
              <p>Size: {project.size}</p>
              <p style={{ fontWeight: 'bold', color: '#667eea' }}>${project.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Pricing Page Component
function PricingPage() {
  const [material, setMaterial] = useState('pla')
  const [weight, setWeight] = useState('')
  const [printTime, setPrintTime] = useState('')
  const [priceData, setPriceData] = useState({
    material_cost: 0,
    time_cost: 0,
    setup_fee: 5.00,
    total: 5.00
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleCalculate = async (e) => {
    e.preventDefault()
    setError('')
    
    if (!weight || !printTime) {
      setError('Please fill in all fields')
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`${API_URL}/api/calculate-price`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          material,
          weight: parseFloat(weight),
          print_time: parseFloat(printTime)
        })
      })

      const data = await response.json()
      
      if (response.ok) {
        setPriceData(data)
      } else {
        setError(data.error || 'Failed to calculate price')
      }
    } catch (err) {
      setError('Error calculating price. Please try again.')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="pricing-page">
      <div className="container">
        <h1>Pricing Calculator</h1>
        <div className="pricing-calculator">
          <div className="calculator-form">
            <form onSubmit={handleCalculate}>
              <div className="form-group">
                <label>Material:</label>
                <select 
                  value={material} 
                  onChange={(e) => setMaterial(e.target.value)}
                >
                  <option value="pla">PLA - $0.10/g</option>
                  <option value="abs">ABS - $0.12/g</option>
                  <option value="petg">PETG - $0.15/g</option>
                  <option value="tpu">TPU - $0.20/g</option>
                </select>
              </div>
              <div className="form-group">
                <label>Estimated Weight (grams):</label>
                <input 
                  type="number" 
                  placeholder="Enter weight" 
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  min="0"
                  step="0.1"
                />
              </div>
              <div className="form-group">
                <label>Print Time (hours):</label>
                <input 
                  type="number" 
                  placeholder="Enter hours" 
                  value={printTime}
                  onChange={(e) => setPrintTime(e.target.value)}
                  min="0"
                  step="0.1"
                />
              </div>
              {error && <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>}
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Calculating...' : 'Calculate Price'}
              </button>
            </form>
          </div>
          <div className="price-display">
            <h3>Estimated Cost</h3>
            <div className="price-breakdown">
              <p>Material: ${priceData.material_cost.toFixed(2)}</p>
              <p>Print Time: ${priceData.time_cost.toFixed(2)}</p>
              <p>Setup Fee: ${priceData.setup_fee.toFixed(2)}</p>
              <hr />
              <p className="total">Total: ${priceData.total.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Contact Page Component
function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [loading, setLoading] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setSubmitStatus(null)

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()
      
      if (response.ok) {
        setSubmitStatus({ type: 'success', message: data.message })
        setFormData({ name: '', email: '', message: '' })
      } else {
        setSubmitStatus({ type: 'error', message: data.error || 'Failed to send message' })
      }
    } catch (err) {
      setSubmitStatus({ type: 'error', message: 'Error sending message. Please try again.' })
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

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
            <form onSubmit={handleSubmit}>
              <input 
                type="text" 
                name="name"
                placeholder="Your Name" 
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input 
                type="email" 
                name="email"
                placeholder="Your Email" 
                value={formData.email}
                onChange={handleChange}
                required
              />
              <textarea 
                name="message"
                placeholder="Your Message" 
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              {submitStatus && (
                <p style={{ 
                  color: submitStatus.type === 'success' ? 'green' : 'red',
                  marginBottom: '1rem'
                }}>
                  {submitStatus.message}
                </p>
              )}
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
