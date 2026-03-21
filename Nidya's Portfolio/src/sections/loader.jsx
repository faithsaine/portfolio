import "./loader.css";

export default function Loader() {
  return (
    <div className="loader">
      <div className="loader-content">
        <h1 className="loader-title">Polishing the ink and quill...</h1>

        <div className="loader-line">
          <div className="loader-line-inner"></div>
        </div>
      </div>
    </div>
  );
}