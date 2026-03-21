import "./hero.css";
import heroImage from "../images/hero.jpg";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-grid">

          {/* Text */}
          <div className="hero-text">
            <h1>
              Hello, <br />
              I'm <span className="hero-name">Nidya</span>
            </h1>

            <h2 className="hero-role">Editor & Writer</h2>

            <p className="hero-description">
              Crafting works with love and passion. ♡
            </p>

            <div className="hero-buttons">
              <button className="btn primary">View Work</button>
              <button className="btn secondary">Contact Me</button>
            </div>
          </div>

          
          <div className="hero-image">
            <div className="image-wrapper">
              <img src={heroImage} alt="hero visual" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;