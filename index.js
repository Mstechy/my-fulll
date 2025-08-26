import Link from 'next/link'

export default function Services() {
  return (
    <>
      <section>
        <h1>Our Services</h1>
        <p>Discover our comprehensive range of beauty and wellness services, designed to enhance your natural beauty and boost your confidence.</p>
      </section>

      <section>
        <div className="grid">
          <div className="card">
            <p className="small">60-90 minutes</p>
            <h3>Facial Treatments</h3>
            <p className="small">25,000 - 45,000 XAF</p>
            <p>Professional facial treatments tailored to your skin type and concerns</p>
            <h4>What's Included</h4>
            <ul className="small">
              <li>Deep cleansing and exfoliation</li>
              <li>Customized mask application</li>
              <li>Moisturizing and hydration</li>
            </ul>
            <div className="row">
              <Link className="btn" href="#">View Details</Link>
              <Link className="btn primary" href="/book-appointment">Book Appointment</Link>
            </div>
          </div>

          <div className="card">
            <p className="small">45-90 minutes</p>
            <h3>Makeup Services</h3>
            <p className="small">15,000 - 35,000 XAF</p>
            <p>Professional makeup application for special occasions and everyday glamour</p>
            <h4>What's Included</h4>
            <ul className="small">
              <li>Bridal makeup</li>
              <li>Party and event makeup</li>
              <li>Natural everyday makeup</li>
            </ul>
            <div className="row">
              <Link className="btn" href="#">View Details</Link>
              <Link className="btn primary" href="/book-appointment">Book Appointment</Link>
            </div>
          </div>

          <div className="card">
            <p className="small">30-45 minutes</p>
            <h3>Skincare Consultation</h3>
            <p className="small">10,000 - 20,000 XAF</p>
            <p>Personalized skincare advice and product recommendations</p>
            <h4>What's Included</h4>
            <ul className="small">
              <li>Skin analysis and assessment</li>
              <li>Personalized skincare routine</li>
              <li>Product recommendations</li>
            </ul>
            <div className="row">
              <Link className="btn" href="#">View Details</Link>
              <Link className="btn primary" href="/book-appointment">Book Appointment</Link>
            </div>
          </div>

          <div className="card">
            <p className="small">90-120 minutes</p>
            <h3>Body Treatments</h3>
            <p className="small">30,000 - 60,000 XAF</p>
            <p>Relaxing and rejuvenating body treatments for total wellness</p>
            <h4>What's Included</h4>
            <ul className="small">
              <li>Body scrubs and exfoliation</li>
              <li>Moisturizing body wraps</li>
              <li>Cellulite reduction treatments</li>
            </ul>
            <div className="row">
              <Link className="btn" href="#">View Details</Link>
              <Link className="btn primary" href="/book-appointment">Book Appointment</Link>
            </div>
          </div>

          <div className="card">
            <p className="small">45-90 minutes</p>
            <h3>Nail Services</h3>
            <p className="small">8,000 - 25,000 XAF</p>
            <p>Professional nail care and beautiful nail art designs</p>
            <h4>What's Included</h4>
            <ul className="small">
              <li>Manicure and pedicure</li>
              <li>Gel and acrylic nails</li>
              <li>Nail art and designs</li>
            </ul>
            <div className="row">
              <Link className="btn" href="#">View Details</Link>
              <Link className="btn primary" href="/book-appointment">Book Appointment</Link>
            </div>
          </div>

          <div className="card">
            <p className="small">60-120 minutes</p>
            <h3>Hair Treatments</h3>
            <p className="small">20,000 - 40,000 XAF</p>
            <p>Nourishing hair treatments for healthy, beautiful hair</p>
            <h4>What's Included</h4>
            <ul className="small">
              <li>Hair conditioning treatments</li>
              <li>Scalp treatments and massages</li>
              <li>Hair repair and restoration</li>
            </ul>
            <div className="row">
              <Link className="btn" href="#">View Details</Link>
              <Link className="btn primary" href="/book-appointment">Book Appointment</Link>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2>Why Choose Our Services?</h2>
        <p>We combine expertise, premium products, and personalized care to deliver exceptional results</p>
        <div className="grid">
          <div className="card"><h3>Expert Professionals</h3><p>Certified and experienced beauty specialists</p></div>
          <div className="card"><h3>Premium Products</h3><p>High-quality, safe, and effective products</p></div>
          <div className="card"><h3>Personalized Care</h3><p>Tailored treatments for your unique needs</p></div>
          <div className="card"><h3>Convenient Booking</h3><p>Easy online booking and flexible scheduling</p></div>
        </div>

        <h2>Ready to Transform Your Beauty?</h2>
        <div className="row">
          <Link className="btn primary" href="/book-appointment">Book Appointment</Link>
          <Link className="btn" href="/contact">Contact Us</Link>
        </div>
      </section>
    </>
  )
}