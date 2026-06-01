function Contact() {
  return (
    <div
      style={{
        padding: "50px",
        backgroundColor: "#f4f6f9",
        minHeight: "100vh"
      }}
    >
      <h1
        style={{
          color: "#0b1f3a",
          textAlign: "center"
        }}
      >
        Contact Us
      </h1>

      <p
        style={{
          textAlign: "center",
          fontSize: "18px",
          marginBottom: "40px"
        }}
      >
        Get in touch with Bright School for more information.
      </p>

      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          maxWidth: "600px",
          margin: "auto",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
        }}
      >

        <h2>📍 Address</h2>
        <p>Kigali, Rwanda</p>

        <h2><i class="fa-solid fa-phone"></i></h2>
        <a href="tel:+250795017424">
          +250 795017424
        </a>

        <h2><i class="fa-solid fa-at"></i></h2>
        <br />
        <a href="mailto:info@brightschool.com">
          info@brightschool.com
        </a>

        <h2><i class="fa-brands fa-whatsapp"></i></h2>
        <br />
        <a
          href="https://wa.me/250795017424"
          target="_blank"
          rel="noreferrer"
        >
          Chat on WhatsApp
        </a>

        <h2><i class="fa-brands fa-instagram"></i></h2>
        <br />
        <a
          href="https://www.instagram.com/___ani_t_h_a____/"
          target="_blank"
          rel="noreferrer"
        >
          Visit Instagram
        </a>

        <h2><i class="fa-brands fa-facebook"></i></h2>
        <br />
        <a
          href="https://www.facebook.com/anitha.2anni"
          target="_blank"
          rel="noreferrer"
        >
          Visit Facebook
        </a>

      </div>
    </div>
  );
}

export default Contact;