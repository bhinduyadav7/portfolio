function Contact() {
  return (
    <section className="contact" id="contact">

      <h2>Let's Connect</h2>

      <div className="contact-box">

        <p>
          📧 <strong>Email:</strong>{" "}
          <a
            href="mailto:bhinduy7@gmail.com"
            style={{ color: "#60a5fa", textDecoration: "none" }}
          >
            bhinduy7@gmail.com
          </a>
        </p>

        <p>
          📱 <strong>Phone:</strong>{" "}
          <a
            href="tel:+919483510522"
            style={{ color: "#60a5fa", textDecoration: "none" }}
          >
            +91 9483510522
          </a>
        </p>

        <p>
          💼 <strong>LinkedIn:</strong>{" "}
          <a
            href="https://www.linkedin.com/in/bhindu-bai-yadav-36578228a"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#60a5fa", textDecoration: "none" }}
          >
            LinkedIn
          </a>
        </p>

        <p>
          💻 <strong>GitHub:</strong>{" "}
          <a
            href="https://github.com/bhinduyadav7"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#60a5fa", textDecoration: "none" }}
          >
            GitHub
          </a>
        </p>

      </div>

    </section>
  );
}

export default Contact;