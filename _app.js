import Link from "next/link"
import { useRouter } from "next/router"
import "../styles/globals.css"

export default function MyApp({ Component, pageProps }) {
  const router = useRouter()

  // helper to check if the link is active
  const isActive = (path) => router.pathname === path

  return (
    <>
      <nav className="nav container">
        <div className="logo">
          <Link href="/">Glamour Beauty</Link>
        </div>
        <div className="spacer" />

        <Link href="/" className={isActive("/") ? "active" : ""}>Home</Link>
        <Link href="/services" className={isActive("/services") ? "active" : ""}>Services</Link>
        <Link href="/cosmetics" className={isActive("/cosmetics") ? "active" : ""}>Cosmetics</Link>
        <Link href="/about" className={isActive("/about") ? "active" : ""}>About</Link>
        <Link href="/contact" className={isActive("/contact") ? "active" : ""}>Contact</Link>
        <Link href="/book-appointment" className={btn primary ${isActive("/book-appointment") ? "active" : ""}}>
          Book Now
        </Link>
      </nav>

      <main className="container">
        <Component {...pageProps} />
      </main>

      <footer>
        <div className="container">
          <div className="footer-grid">
            <div>
              <h4>Glamour Beauty</h4>
              <p>Your trusted beauty & wellness destination.</p>
            </div>
            <div>
              <h4>Quick Links</h4>
              <ul>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/services">Services</Link></li>
                <li><Link href="/cosmetics">Cosmetics</Link></li>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <p>Yaoundé, Cameroon</p>
              <p>+237 6 77 123 456</p>
              <p>info@glamourbeauty.com</p>
            </div>
          </div>
          <p className="copyright">
            © {new Date().getFullYear()} Glamour Beauty. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  )
}