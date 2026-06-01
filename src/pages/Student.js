import "../App.css";

function Students() {
  return (
    <div className="section">

      <h1 className="section-title">Our Students</h1>

      <div className="card-container">

        <div className="card">
          <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644" alt="" />
          <div className="card-content">
            <h2>Alice</h2>
            <p>Class: Senior 4</p>
            <p>Performance: Excellent</p>
          </div>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f" alt="" />
          <div className="card-content">
            <h2>Brian</h2>
            <p>Class: Senior 3</p>
            <p>Performance: Very Good</p>
          </div>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b" alt="" />
          <div className="card-content">
            <h2>Clara</h2>
            <p>Class: Senior 2</p>
            <p>Performance: Good</p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Students;