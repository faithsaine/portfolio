import "./hero.css";
import heroImage from "../images/hero.jpg";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-grid">
          <div className="hero-image">
            <div className="image-wrapper">
              <img src={heroImage} alt="hero visual" />
            </div>
          </div>

          <div className="hero-text">
            <h1>
              Hello,
              <br />
              I'm <span className="hero-name">Nidya.</span>
            </h1>

            <h2 className="hero-role">Editor & Writer</h2>

            

          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;