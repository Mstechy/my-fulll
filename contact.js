export default function Contact() {
  return (
    <>
      <section>
        <h1>Contact Us</h1>
        <p>We’d love to hear from you! Reach out to us for inquiries, bookings, or partnerships.</p>
        
        <h3>📍 Location</h3>
        <p>123 Beauty Street, Yaoundé, Cameroon</p>
        
        <h3>📞 Phone</h3>
        <p>+237 6 77 123 456</p>
        
        <h3>✉ Email</h3>
        <p>info@glamourbeauty.com</p>
      </section>

      <section>
        <h2>Send Us a Message</h2>
        <form>
          <input type="text" placeholder="Your Name" required /><br/>
          <input type="email" placeholder="Your Email" required /><br/>
          <textarea placeholder="Your Message" required></textarea><br/>
          <button type="submit" className="btn primary">Send</button>
        </form>
      </section>
    </>
  )
}