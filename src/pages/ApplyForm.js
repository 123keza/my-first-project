function ApplyForm() {
  return (
    <div className="section">

      <h1 className="section-title">School Application Form</h1>

      <div className="contact-box">

        <form>

          <input
            type="text"
            placeholder="Full Name"
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Email"
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="Class Applying For"
            style={inputStyle}
          />

          <textarea
            placeholder="Your Message"
            style={inputStyle}
          />

          <button type="submit" style={btnStyle}>
            Submit Application
          </button>

        </form>

      </div>

    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "1px solid #ccc"
};

const btnStyle = {
  background: "#0b1f3a",
  color: "white",
  padding: "12px",
  width: "100%",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

export default ApplyForm;