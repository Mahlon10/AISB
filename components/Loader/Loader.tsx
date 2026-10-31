import "../Loader/Loader.css";

export default function Loader() {
  return (
    <div className="card">
      <div className="loader">
        <p>AI in</p>

        <div className="words">
          <span className="word">Retail</span>
          <span className="word">Fashion</span>
          <span className="word">Agric</span>
          <span className="word">Consulting</span>
          <span className="word">Tourism</span>
        </div>
      </div>
    </div>
  );
}