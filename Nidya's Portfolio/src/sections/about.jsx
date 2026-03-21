import aboutimg from "../images/image.png";
import Accordion from "../features/accordion";
import "./about.css";

export default function About() {
  return (
    <div className="about-container">
      <div className="about-card">

        
        <div className="about-image">
          <img src={aboutimg} alt="About me" />
        </div>

       
        <div className="about-content">
          <h2>Get to Know Me!</h2>

          <p className="about-text">
            I am a writer with an interest in storytelling,
            editing, and creative expression. :3 I enjoy working on both fiction and
            non-fiction projects while continuously improving my skills.
          </p>

          
          <Accordion />
        </div>

      </div>
    </div>
  );
}