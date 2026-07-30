function Projects() {

  return (

    <section className="projects" id="projects">

      <h2>Featured Project</h2>

      <div className="project-card">

        <h3>CareClarity</h3>

        <h4>Flutter • Firebase • Twilio • Cloud Functions</h4>

        <p>

          CareClarity is an automated healthcare reminder system
          designed for elderly patients.

          It integrates Firebase Cloud Firestore,
          Twilio Voice API and Cloud Functions
          to send medicine reminders through
          voice calls and SMS notifications.

        </p>

        <div className="gallery">

          <img src="/care1.png"/>

          <img src="/care2.png"/>

          <img src="/care3.png"/>

          <img src="/care4.png"/>

          <img src="/care5.png"/>

          <img src="/firebase.png"/>

          <img src="/sms.png"/>

          <img src="/call.png"/>

        </div>

      </div>

      <h2 style={{marginTop:"80px"}}>Other Projects</h2>

      <div className="project-grid">

        <div className="project-card">

          <h3>Food Delivery Web Application</h3>

          <h4>Java • Servlets • JDBC • MySQL</h4>

          <p>

            Responsive online food ordering
            application with authentication,
            menu browsing,
            shopping cart
            and order management.

          </p>

        </div>

        <div className="project-card">

          <h3>3D Product Landing Page</h3>

          <h4>React • ThreeJS • GSAP</h4>

          <p>

            Interactive frontend project
            featuring animations,
            modern UI,
            responsive design
            and smooth scrolling and deployed in Vercel.

          </p>

        </div>

        <div className="project-card">

          <h3>CNN Waste Segregation</h3>

          <h4>Python • TensorFlow • Keras</h4>

          <p>

            Image classification system
            using Convolutional Neural Networks
            for automatic waste segregation.

          </p>

        </div>

      </div>


        <div className="project-card">

  <h3>ShareGo – Smart Travel Community App</h3>

  <h4>React Native • Expo • Firebase • TypeScript</h4>

  <p>
    Collaborated with a startup team to develop the frontend of a
    cross-platform travel application using React Native and Expo Router.
    Built responsive user interfaces, integrated Firebase services,
    and implemented core travel and community features.
  </p>

  <ul style={{ marginTop: "15px", paddingLeft: "20px", lineHeight: "1.8" }}>
    <li>Developed responsive UI using React Native, Expo Router, and TypeScript.</li>
    <li>Integrated Firebase Authentication and Firestore for user management and real-time data.</li>
    <li>Implemented ride booking, trip management, AI chat, community, and profile modules.</li>
    <li>Collaborated with the startup team using Git and Agile development practices.</li>
  </ul>

</div>



<div className="project-card">

  <h3>AcadMate - Full Stack Academic Resource Management System</h3>

  <h4>Java • Spring Boot • HTML • CSS • JavaScript • SQL</h4>

  <p>
    AcadMate is a full-stack academic resource management system developed
    as part of a four-member team to help college students access
    semester-wise question papers, study materials, and academic resources
    efficiently.
  </p>

  <ul style={{ marginTop: "15px", paddingLeft: "20px", lineHeight: "1.8" }}>
    <li>Contributed to the design and development of the application as part of a 4-member team.</li>
    <li>Developed backend functionalities using Java and Spring Boot to manage academic resources and user requests.</li>
    <li>Built responsive frontend interfaces using HTML, CSS, and JavaScript.</li>
    <li>Designed and optimized SQL queries for efficient storage and retrieval of academic data.</li>
  </ul>

</div>
    </section>

  );

}

export default Projects;