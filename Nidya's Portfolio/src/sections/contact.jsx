import "./contact.css";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.user_name.value;
    const email = e.target.user_email.value;
    const message = e.target.message.value;

    const mailtoLink = `mailto:yourname@email.com?subject=Message from ${name}&body=${message} (${email})`;

    window.location.href = mailtoLink;
  };

  return (
    <section className="contact">
      <h2>Contact Me</h2>

      <p className="contact-subtext">
        Feel free to reach out if you'd like to collaborate, ask something, or just say hello. :D
      </p>

      <div className="contact-info">
        <p>
          Email:{" "}
          <a href="mailto:yelsniaf@gmail.com">yelsniaf@gmail.com</a>
        </p>
        <p>
          Github:{" "}
          <a href="https://github.com/faithsaine" target="_blank" rel="noreferrer">
            github.com/faithsaine
          </a>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="contact-form">
        <input name="user_name" type="text" placeholder="Your name" required />
        <input name="user_email" type="email" placeholder="Your email" required />
        <textarea name="message" placeholder="Your message" rows="4" required />

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}

export default Contact;