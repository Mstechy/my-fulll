import Link from "next/link";

export default function Layout({ children }) {
  return (
    <>
      <header className="container">
        <nav className="nav">
          <Link href="/" className="logo">GlowBeauty Premium Cosmetics</Link>
          <div className="spacer" />
          <Link href="/cosmetics">Our Shop</Link>
          <Link href="/services">Services</Link>
          <Link href="/book-appointment">Booking</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/about">About</Link>
        </nav>
      </header>
      <main className="container">{children}</main>
      <footer>
        <div className="container">
          <h3>GlowBeauty</h3>
          <p className="small">Premium Cosmetics</p>
          <p className="small">
            Since 2008, we've been curating the finest collection of luxury
            cosmetics and beauty products. Our passion for quality and beauty
            drives everything we do.
          </p>
          <p className="small">contact@glowbeauty.com</p>

          <div className="footer-grid">
            <div>
              <h4>Quick Links</h4>
              <ul className="small">
                <li><Link href="/cosmetics">Shop Cosmetics</Link></li>
                <li><Link href="/services">Our Services</Link></li>
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/contact">Contact</Link></li>
                <li><Link href="/book-appointment">Beauty Consultation</Link></li>
              </ul>
            </div>
            <div>
              <h4>Customer Service</h4>
              <ul className="small">
                <li><Link href="#">Skincare Guide</Link></li>
                <li><Link href="#">Beauty Tips</Link></li>
              </ul>
            </div>
            <div>
              <h4>Follow Us</h4>
              <h4>Stay Updated</h4>
              <p className="small">Subscribe</p>
            </div>
          </div>

          <p className="small copyright">
            © 2025 GlowBeauty - Premium Cosmetics. All rights reserved.{' '}
            <Link href="#">Privacy Policy</Link> · <Link href="#">Terms of Service</Link> · <Link href="#">Sitemap</Link>
          </p>
        </div>
      </footer>
    </>
  );
}