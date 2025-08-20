"use client"

const Page = () => {
  const showTestimonial = (index) => {
    const testimonials = document.querySelectorAll(".testimonial")
    const sliderBtns = document.querySelectorAll(".slider-btn")

    testimonials.forEach((testimonial) => testimonial.classList.remove("active"))
    sliderBtns.forEach((btn) => btn.classList.remove("active"))

    testimonials[index].classList.add("active")
    sliderBtns[index].classList.add("active")
  }

  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>NovaTech Solutions - AI-Powered Productivity Tools</title>
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;900&family=Open+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
        <style
          dangerouslySetInnerHTML={{
            __html: `
          :root {
            --primary: #164e63;
            --primary-foreground: #ffffff;
            --secondary: #00aaff;
            --background: #ffffff;
            --foreground: #475569;
            --card: #ecfeff;
            --card-foreground: #164e63;
            --muted: #f0f4f8;
            --border: #d1d5db;
            --radius: 0.5rem;
          }

          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: 'Open Sans', sans-serif;
            line-height: 1.6;
            color: var(--foreground);
            background: var(--background);
          }

          .font-heading {
            font-family: 'Montserrat', sans-serif;
          }

          .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
          }

          /* Header Styles */
          .header {
            position: fixed;
            top: 0;
            width: 100%;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            z-index: 1000;
            padding: 1rem 0;
            transition: all 0.3s ease;
          }

          .nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .logo {
            font-family: 'Montserrat', sans-serif;
            font-size: 1.5rem;
            font-weight: 900;
            color: var(--primary);
          }

          .nav-links {
            display: flex;
            list-style: none;
            gap: 2rem;
          }

          .nav-links a {
            text-decoration: none;
            color: var(--foreground);
            font-weight: 500;
            transition: color 0.3s ease;
          }

          .nav-links a:hover {
            color: var(--primary);
          }

          .cta-btn {
            background: var(--primary);
            color: var(--primary-foreground);
            padding: 0.75rem 1.5rem;
            border: none;
            border-radius: var(--radius);
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            text-decoration: none;
            display: inline-block;
          }

          .cta-btn:hover {
            background: var(--secondary);
            transform: translateY(-2px);
          }

          /* Hero Section */
          .hero {
            min-height: 100vh;
            display: flex;
            align-items: center;
            background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
            background-size: 200% 200%;
            animation: gradient-shift 8s ease infinite;
            color: white;
            position: relative;
            overflow: hidden;
          }

          .hero::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="20" cy="20" r="2" fill="rgba(255,255,255,0.1)"/><circle cx="80" cy="40" r="1" fill="rgba(255,255,255,0.1)"/><circle cx="40" cy="80" r="1.5" fill="rgba(255,255,255,0.1)"/></svg>');
            animation: float 20s ease-in-out infinite;
          }

          .hero-content {
            text-align: center;
            z-index: 2;
            position: relative;
          }

          .hero h1 {
            font-family: 'Montserrat', sans-serif;
            font-size: 3.5rem;
            font-weight: 900;
            margin-bottom: 1rem;
            opacity: 0;
            animation: fade-in-up 1s ease-out 0.5s forwards;
          }

          .hero p {
            font-size: 1.25rem;
            margin-bottom: 2rem;
            opacity: 0;
            animation: fade-in-up 1s ease-out 0.7s forwards;
          }

          .hero-buttons {
            display: flex;
            gap: 1rem;
            justify-content: center;
            opacity: 0;
            animation: fade-in-up 1s ease-out 0.9s forwards;
          }

          .btn-secondary {
            background: transparent;
            color: white;
            border: 2px solid white;
            padding: 0.75rem 1.5rem;
            border-radius: var(--radius);
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            text-decoration: none;
            display: inline-block;
          }

          .btn-secondary:hover {
            background: white;
            color: var(--primary);
          }

          /* About Section */
          .about {
            padding: 5rem 0;
            background: var(--background);
          }

          .about-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 3rem;
            align-items: center;
          }

          .about h2 {
            font-family: 'Montserrat', sans-serif;
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--primary);
            margin-bottom: 1rem;
          }

          .about p {
            font-size: 1.1rem;
            line-height: 1.8;
            margin-bottom: 1rem;
          }

          /* Services Section */
          .services {
            padding: 5rem 0;
            background: var(--muted);
          }

          .services h2 {
            font-family: 'Montserrat', sans-serif;
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--primary);
            text-align: center;
            margin-bottom: 3rem;
          }

          .services-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
          }

          .service-card {
            background: white;
            padding: 2rem;
            border-radius: var(--radius);
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            text-align: center;
            transition: all 0.3s ease;
            cursor: pointer;
          }

          .service-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
          }

          .service-icon {
            font-size: 3rem;
            color: var(--primary);
            margin-bottom: 1rem;
          }

          .service-card h3 {
            font-family: 'Montserrat', sans-serif;
            font-size: 1.5rem;
            font-weight: 600;
            margin-bottom: 1rem;
            color: var(--primary);
          }

          /* Testimonials Section */
          .testimonials {
            padding: 5rem 0;
            background: var(--background);
          }

          .testimonials h2 {
            font-family: 'Montserrat', sans-serif;
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--primary);
            text-align: center;
            margin-bottom: 3rem;
          }

          .testimonial-slider {
            position: relative;
            max-width: 800px;
            margin: 0 auto;
          }

          .testimonial {
            background: var(--card);
            padding: 2rem;
            border-radius: var(--radius);
            text-align: center;
            display: none;
          }

          .testimonial.active {
            display: block;
            animation: fade-in-up 0.5s ease-out;
          }

          .testimonial p {
            font-size: 1.1rem;
            font-style: italic;
            margin-bottom: 1rem;
          }

          .testimonial-author {
            font-weight: 600;
            color: var(--primary);
          }

          .slider-nav {
            display: flex;
            justify-content: center;
            gap: 1rem;
            margin-top: 2rem;
          }

          .slider-btn {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: var(--border);
            border: none;
            cursor: pointer;
            transition: background 0.3s ease;
          }

          .slider-btn.active {
            background: var(--primary);
          }

          /* CTA Section */
          .cta-section {
            padding: 5rem 0;
            background: var(--primary);
            color: white;
            text-align: center;
          }

          .cta-section h2 {
            font-family: 'Montserrat', sans-serif;
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 1rem;
          }

          .cta-section p {
            font-size: 1.25rem;
            margin-bottom: 2rem;
          }

          /* Contact Section */
          .contact {
            padding: 5rem 0;
            background: var(--muted);
          }

          .contact h2 {
            font-family: 'Montserrat', sans-serif;
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--primary);
            text-align: center;
            margin-bottom: 3rem;
          }

          .contact-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 3rem;
          }

          .contact-form {
            background: white;
            padding: 2rem;
            border-radius: var(--radius);
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          }

          .form-group {
            margin-bottom: 1.5rem;
          }

          .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 600;
            color: var(--primary);
          }

          .form-group input,
          .form-group textarea {
            width: 100%;
            padding: 0.75rem;
            border: 2px solid var(--border);
            border-radius: var(--radius);
            font-family: inherit;
            transition: border-color 0.3s ease;
          }

          .form-group input:focus,
          .form-group textarea:focus {
            outline: none;
            border-color: var(--primary);
          }

          .error {
            color: #dc2626;
            font-size: 0.875rem;
            margin-top: 0.25rem;
          }

          .map-container {
            border-radius: var(--radius);
            overflow: hidden;
            height: 400px;
          }

          /* Footer */
          .footer {
            background: var(--primary);
            color: white;
            padding: 3rem 0 1rem;
          }

          .footer-content {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
            margin-bottom: 2rem;
          }

          .footer h3 {
            font-family: 'Montserrat', sans-serif;
            font-weight: 600;
            margin-bottom: 1rem;
          }

          .footer ul {
            list-style: none;
          }

          .footer ul li {
            margin-bottom: 0.5rem;
          }

          .footer a {
            color: white;
            text-decoration: none;
            transition: color 0.3s ease;
          }

          .footer a:hover {
            color: var(--secondary);
          }

          .social-links {
            display: flex;
            gap: 1rem;
          }

          .social-links a {
            display: inline-block;
            width: 40px;
            height: 40px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
          }

          .social-links a:hover {
            background: var(--secondary);
            transform: translateY(-2px);
          }

          .footer-bottom {
            text-align: center;
            padding-top: 2rem;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
          }

          /* Animations */
          @keyframes gradient-shift {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }

          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }

          @keyframes fade-in-up {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          /* Responsive Design */
          @media (max-width: 768px) {
            .nav-links {
              display: none;
            }

            .hero h1 {
              font-size: 2.5rem;
            }

            .hero-buttons {
              flex-direction: column;
              align-items: center;
            }

            .about-grid,
            .contact-grid {
              grid-template-columns: 1fr;
            }

            .services-grid {
              grid-template-columns: 1fr;
            }
          }
        `,
          }}
        />
      </head>
      <body>
        {/* Header */}
        <header className="header">
          <nav className="nav container">
            <div className="logo">NovaTech</div>
            <ul className="nav-links">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#testimonials">Testimonials</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
            <a href="#contact" className="cta-btn">
              Get Started
            </a>
          </nav>
        </header>

        {/* Hero Section */}
        <section id="home" className="hero">
          <div className="container">
            <div className="hero-content">
              <h1>Revolutionize Your Productivity with AI</h1>
              <p>
                Transform your workflow with NovaTech&apos;s cutting-edge AI-powered productivity tools. Streamline
                processes, boost efficiency, and unlock your team&apos;s full potential.
              </p>
              <div className="hero-buttons">
                <a href="#services" className="cta-btn">
                  Learn More
                </a>
                <a href="#contact" className="btn-secondary">
                  Get Started
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="about">
          <div className="container">
            <div className="about-grid">
              <div>
                <h2>About NovaTech Solutions</h2>
                <p>
                  At NovaTech Solutions, we&apos;re pioneering the future of workplace productivity through innovative
                  AI technology. Our mission is to empower businesses of all sizes to achieve more with intelligent
                  automation and data-driven insights.
                </p>
                <p>
                  Founded by industry experts with decades of experience in AI and enterprise software, we understand
                  the challenges modern businesses face. Our solutions are designed to seamlessly integrate into your
                  existing workflows while delivering measurable results.
                </p>
              </div>
              <div>
                <img
                  src="/placeholder.svg?height=400&width=500"
                  alt="NovaTech Office"
                  style={{ width: "100%", borderRadius: "var(--radius)" }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="services">
          <div className="container">
            <h2>Our AI-Powered Services</h2>
            <div className="services-grid">
              <div className="service-card">
                <div className="service-icon">
                  <i className="fas fa-robot"></i>
                </div>
                <h3>Intelligent Automation</h3>
                <p>
                  Automate repetitive tasks and workflows with our advanced AI algorithms. Reduce manual work by up to
                  80% while maintaining accuracy and reliability.
                </p>
              </div>
              <div className="service-card">
                <div className="service-icon">
                  <i className="fas fa-chart-line"></i>
                </div>
                <h3>Predictive Analytics</h3>
                <p>
                  Leverage machine learning to forecast trends, identify opportunities, and make data-driven decisions
                  that drive business growth and efficiency.
                </p>
              </div>
              <div className="service-card">
                <div className="service-icon">
                  <i className="fas fa-users"></i>
                </div>
                <h3>Team Collaboration</h3>
                <p>
                  Enhance team productivity with AI-powered collaboration tools that streamline communication, project
                  management, and knowledge sharing.
                </p>
              </div>
              <div className="service-card">
                <div className="service-icon">
                  <i className="fas fa-shield-alt"></i>
                </div>
                <h3>Smart Security</h3>
                <p>
                  Protect your business with AI-driven security solutions that detect threats, prevent breaches, and
                  ensure compliance with industry standards.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="testimonials">
          <div className="container">
            <h2>What Our Clients Say</h2>
            <div className="testimonial-slider">
              <div className="testimonial active">
                <p>
                  &quot;NovaTech&apos;s AI solutions have transformed our operations. We&apos;ve seen a 60% increase in
                  productivity and significant cost savings across all departments.&quot;
                </p>
                <div className="testimonial-author">- Sarah Johnson, CEO of TechCorp</div>
              </div>
              <div className="testimonial">
                <p>
                  &quot;The automation tools are incredible. What used to take our team hours now happens automatically,
                  allowing us to focus on strategic initiatives.&quot;
                </p>
                <div className="testimonial-author">- Michael Chen, Operations Director at InnovateLab</div>
              </div>
              <div className="testimonial">
                <p>
                  &quot;Outstanding support and cutting-edge technology. NovaTech has been instrumental in our digital
                  transformation journey.&quot;
                </p>
                <div className="testimonial-author">- Emily Rodriguez, CTO of FutureWorks</div>
              </div>
            </div>
            <div className="slider-nav">
              <button className="slider-btn active" onClick={() => showTestimonial(0)}></button>
              <button className="slider-btn" onClick={() => showTestimonial(1)}></button>
              <button className="slider-btn" onClick={() => showTestimonial(2)}></button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="container">
            <h2>Join Thousands Using NovaTech Today</h2>
            <p>
              Ready to revolutionize your productivity? Start your free trial and experience the power of AI-driven
              solutions.
            </p>
            <a href="#contact" className="cta-btn" style={{ background: "white", color: "var(--primary)" }}>
              Start Free Trial
            </a>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="contact">
          <div className="container">
            <h2>Get In Touch</h2>
            <div className="contact-grid">
              <form className="contact-form" id="contactForm">
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input type="text" id="name" name="name" required />
                  <div className="error" id="nameError"></div>
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input type="email" id="email" name="email" required />
                  <div className="error" id="emailError"></div>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea id="message" name="message" rows={5} required></textarea>
                  <div className="error" id="messageError"></div>
                </div>
                <button type="submit" className="cta-btn" style={{ width: "100%" }}>
                  Send Message
                </button>
              </form>
              <div className="map-container">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1234567890123!2d-74.0059413!3d40.7127753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ2LjAiTiA3NMKwMDAnMjEuNCJX!5e0!3m2!1sen!2sus!4v1234567890123"
                  width="100%"
                  height="100%"
                  style={{ border: "0" }}
                  allowFullScreen={true}
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="container">
            <div className="footer-content">
              <div>
                <h3>NovaTech Solutions</h3>
                <p>
                  Revolutionizing productivity through AI-powered innovation. Transform your business with our
                  cutting-edge solutions.
                </p>
              </div>
              <div>
                <h3>Quick Links</h3>
                <ul>
                  <li>
                    <a href="#home">Home</a>
                  </li>
                  <li>
                    <a href="#about">About</a>
                  </li>
                  <li>
                    <a href="#services">Services</a>
                  </li>
                  <li>
                    <a href="#contact">Contact</a>
                  </li>
                </ul>
              </div>
              <div>
                <h3>Services</h3>
                <ul>
                  <li>
                    <a href="#services">Intelligent Automation</a>
                  </li>
                  <li>
                    <a href="#services">Predictive Analytics</a>
                  </li>
                  <li>
                    <a href="#services">Team Collaboration</a>
                  </li>
                  <li>
                    <a href="#services">Smart Security</a>
                  </li>
                </ul>
              </div>
              <div>
                <h3>Follow Us</h3>
                <div className="social-links">
                  <a href="#">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="#">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                  <a href="#">
                    <i className="fab fa-instagram"></i>
                  </a>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; 2024 NovaTech Solutions. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}

export default Page

window.addEventListener("DOMContentLoaded", () => {
  // Auto-slide testimonials
  let currentTestimonial = 0
  const testimonials = document.querySelectorAll(".testimonial")
  setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length
    testimonials[currentTestimonial].classList.add("active")
    document.querySelectorAll(".slider-btn")[currentTestimonial].classList.add("active")
  }, 5000)

  // Form Validation
  document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault()

    const name = document.getElementById("name").value.trim()
    const email = document.getElementById("email").value.trim()
    const message = document.getElementById("message").value.trim()

    let isValid = true

    // Clear previous errors
    document.querySelectorAll(".error").forEach((error) => (error.textContent = ""))

    // Validate name
    if (name.length < 2) {
      document.getElementById("nameError").textContent = "Name must be at least 2 characters long"
      isValid = false
    }

    // Validate email
    const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/
    if (!emailRegex.test(email)) {
      document.getElementById("emailError").textContent = "Please enter a valid email address"
      isValid = false
    }

    // Validate message
    if (message.length < 10) {
      document.getElementById("messageError").textContent = "Message must be at least 10 characters long"
      isValid = false
    }

    if (isValid) {
      alert("Thank you for your message! We'll get back to you soon.")
      this.reset()
    }
  })

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Header scroll effect
  window.addEventListener("scroll", () => {
    const header = document.querySelector(".header")
    if (window.scrollY > 100) {
      header.style.background = "rgba(255, 255, 255, 0.98)"
      header.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)"
    } else {
      header.style.background = "rgba(255, 255, 255, 0.95)"
      header.style.boxShadow = "none"
    }
  })

  // Fade in animation on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe elements for fade-in animation
  document.querySelectorAll(".service-card, .about-grid > div, .testimonial-slider").forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "opacity 0.8s ease, transform 0.8s ease"
    observer.observe(el)
  })
})
