import "./contact.css";

function Contact() {
  return (
    <section className="contact">
      <h2>Contact</h2>

      <p>
        Feel free to reach out if you'd like to collaborate,
        ask something, or just say hello.
      </p>

      <div className="contact-info">
        <p>Email: yourname@email.com</p>
        <p>Github: github.com/yourusername</p>
        <p>LinkedIn: linkedin.com/in/yourusername</p>
      </div>

      <form className="contact-form">
        <input type="text" placeholder="Your name" required />
        <input type="email" placeholder="Your email" required />
        <textarea placeholder="Your message" rows="4"></textarea>

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}

export default Contact;