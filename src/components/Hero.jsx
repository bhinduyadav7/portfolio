function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-left">

        <h3>Hello 👋 I'm</h3>

        <h1>Bhindu Bai Y</h1>

        <h2>Software Developer</h2>

        <p>
          Passionate Full Stack Developer with experience in Java, Python
          React, Frontend Technologies , Spring Boot, Firebase and MySQL .
        </p>

        <div className="buttons">
          <a href="/resume.pdf" download>
          <button>Download Resume</button>
          </a>
          <button className="outline">View Projects</button>
        </div>

      </div>

      <div className="hero-right">
        <img src="/profile.jpg" alt="profile"/>
      </div>

    </section>
  );
}

export default Hero;