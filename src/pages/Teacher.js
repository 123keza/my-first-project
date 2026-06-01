import "../App.css";

function Teachers() {
  return (
    <div className="section">

      <h1 className="section-title">Our Teachers</h1>

      <div className="card-container">

        <div className="card">
          <img src="https://images.unsplash.com/photo-1607746882042-944635dfe10e" alt="teacher" />
          <div className="card-content">
            <h2>Mr. John</h2>
            <p>Mathematics Teacher</p>
            <p>Experience: 5 Years</p>
          </div>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df" alt="teacher" />
          <div className="card-content">
            <h2>Ms. Sarah</h2>
            <p>English Teacher</p>
            <p>Experience: 7 Years</p>
          </div>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1531891437562-4301cf35b7e4" alt="teacher" />
          <div className="card-content">
            <h2>Mr. David</h2>
            <p>Science Teacher</p>
            <p>Experience: 6 Years</p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Teachers;