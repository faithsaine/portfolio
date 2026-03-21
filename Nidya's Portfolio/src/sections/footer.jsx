import "./footer.css";
import { FaInstagram, FaEnvelope, FaGithub } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      
      
      <div className="footer-left">
        <a href="https://instagram.com/nidiyeah" target="_blank">
          <FaInstagram />
        </a>
        <a href="mailto:yelsniaf@gmail.com">
          <FaEnvelope />
        </a>
        <a href="https://github.com/faithsaine" target="_blank">
          <FaGithub />
        </a>
      </div>

      
      <div className="footer-right">
        © 2026 Yosevin Naisya Nidya
      </div>

    </footer>
  );
}

export default Footer;