import { useEffect, useState } from "react";
import "./loader.css";

export default function Loader({ onFinish }) {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFade(true);
      setTimeout(onFinish, 600);
    }, 1800);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className={`loader ${fade ? "fade-out" : ""}`}>
      <div className="loader-content">
        <h1 className="loader-title">Polishing the ink and quill...</h1>

        <div className="loader-line">
          <div className="loader-line-inner"></div>
        </div>
      </div>
    </div>
  );
}