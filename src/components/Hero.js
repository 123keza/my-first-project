import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="hero">
      <h1>Bright Future School</h1>

      <Link to="/apply">
        <button>Apply Now</button>
      </Link>
    </div>
  );
}

export default Hero;