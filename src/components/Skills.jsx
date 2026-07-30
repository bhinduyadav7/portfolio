function Skills() {

 const skills=[

"React",

"JavaScript",

"HTML5",

"CSS3",

"Firebase",

"MySQL",

"SQL",

"Java",

"Spring Boot",

"REST APIs",

"Git",

"GitHub",

"Responsive Design",

"Python",

"AI tools",

"Vercel"
]

  return (

    <section className="skills" id="skills">

      <h2>Skills</h2>

      <div className="skill-container">

        {skills.map((skill) => (

          <div className="skill-card" key={skill}>
            {skill}
          </div>

        ))}

      </div>

    </section>

  );
}

export default Skills;