import Hero from "../components/Hero";
import "../App.css";

function Home() {
  return (
    <div>

      <Hero />

      {/* ABOUT SECTION */}
      <div className="section">

        <h1 className="section-title">
          About Our School
        </h1>

        <p style={{ textAlign: "center", fontSize: "18px" }}>
          Bright School is dedicated to providing quality education,
          modern learning methods, and a safe environment for students
          to grow academically and socially.
        </p>

      </div>

      {/* FEATURES */}
      <div className="section">

        <h1 className="section-title">
          Why Choose Us
        </h1>

        <div className="card-container">

          <div className="card">
            <div className="card-content">
              <h2>Qualified Teachers</h2>
              <p>Experienced teachers guide students to success.</p>
            </div>
          </div>

          <div className="card">
            <div className="card-content">
              <h2>Modern Learning</h2>
              <p>We use technology and practical learning methods.</p>
            </div>
          </div>

          <div className="card">
            <div className="card-content">
              <h2>Safe Environment</h2>
              <p>A secure and friendly environment for all students.</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;