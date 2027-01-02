
import { useState } from "react";
import "./App.css";

// NAVBAR
function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        SK<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#resume">Resume</a>
      </div>

      <a href="mailto:kumbamsanjana849@gmail.com" className="nav-button">
        Contact Me
      </a>
    </nav>
  );
}

// HERO
function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <p className="hero-intro">HELLO, I'M</p>

        <h1>
          Sanjana <span>Kumbam.</span>
        </h1>

        <h2>Full Stack Developer</h2>

        <p className="hero-description">
          An Electronics and Communication Engineering graduate
          passionate about full stack development, building
          responsive web applications, and creating practical
          software solutions.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="hero-primary-btn">
            Explore My Work
          </a>

          <a href="#resume" className="hero-secondary-btn">
            View Resume
          </a>
        </div>

        <div className="hero-availability">
          <span></span>
          Open to Opportunities
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-orbit orbit-one"></div>
        <div className="hero-orbit orbit-two"></div>

        <div className="hero-center">
          <span>SK</span>
        </div>

        <div className="tech-card tech-java">Java</div>
        <div className="tech-card tech-sql">SQL</div>
        <div className="tech-card tech-react">React</div>
        <div className="tech-card tech-node">Node.js</div>
      </div>
    </section>
  );
}

// ABOUT
function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-heading">
        <span>GET TO KNOW ME</span>
        <h2>
          About <span>Me.</span>
        </h2>
      </div>

      <div className="about-container">
        <div className="about-content">
          <span className="about-label">WHO I AM</span>

          <h3>
            Full Stack <span>Developer</span>
          </h3>

          <p>
            I'm Sanjana Kumbam, an Electronics and Communication
            Engineering graduate passionate about Full Stack
            Development, backend technologies, and building
            practical web applications.
          </p>

          <p>
            I enjoy exploring new technologies, strengthening
            my programming skills, and creating solutions
            to real-world problems. I'm particularly interested
            in working across frontend interfaces, backend
            development, and database management.
          </p>

          <div className="about-focus">
            <span>Frontend Development</span>
            <span>Backend Development</span>
            <span>Database Management</span>
          </div>

          <div className="about-signature">
            <span className="about-signature-line"></span>
            <span>Learn. Build. Grow.</span>
          </div>
        </div>

        <div className="about-details">
          <div className="about-details-heading">
            <div className="about-details-icon">
              <span>SK</span>
            </div>

            <div>
              <span className="about-label">PERSONAL INFORMATION</span>
              <h3>Developer Profile</h3>
            </div>
          </div>

          <div className="detail-item">
            <span>Name</span>
            <strong>Sanjana Kumbam</strong>
          </div>

          <div className="detail-item">
            <span>Degree</span>
            <strong>B.Tech – ECE</strong>
          </div>

          <div className="detail-item">
            <span>College</span>
            <strong>TKR</strong>
          </div>

          <div className="detail-item">
            <span>Graduation</span>
            <strong>2021–2025</strong>
          </div>

          <div className="detail-item">
            <span>Career Interest</span>
            <strong>Full Stack Development</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

// SKILLS
function Skills() {
  const skillGroups = [
    {
      title: "Programming",
      skills: ["Java", "OOP", "Java Fundamentals"]
    },
    {
      title: "Backend Technologies",
      skills: ["JDBC", "Java Servlets"]
    },
    {
      title: "Database",
      skills: ["SQL", "Oracle SQL"]
    },
    {
      title: "Frontend",
      skills: ["HTML", "CSS", "JavaScript", "React.js"]
    },
    {
      title: "Testing & Tools",
      skills: [
        "Manual Testing",
        "Test Cases",
        "Debugging",
        "VS Code",
        "Eclipse"
      ]
    },
    {
      title: "Professional Skills",
      skills: [
        "Problem Solving",
        "Communication",
        "Teamwork",
        "Learning"
      ]
    }
  ];

  return (
    <section className="section skills-section" id="skills">
      <div className="section-heading">
        <p>WHAT I WORK WITH</p>
        <h2>Technical Skills</h2>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.title}>
            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// PROJECTS
function Projects() {
  const projects = [
    {
      number: "01",
      title: "Student Registration & Fee Management System",
      category: "Java Backend Project",
      description:
        "A student management application designed to handle student registration, fee information, and student searches.",
      technologies: [
        "Java Servlets",
        "JDBC",
        "Oracle SQL",
        "HTML",
        "CSS"
      ]
    },
    {
      number: "02",
      title: "Navigated.in",
      category: "Web Project",
      description:
        "A responsive overseas education consultancy website developed using frontend technologies.",
      technologies: ["HTML", "CSS", "JavaScript"]
    },
    {
      number: "03",
      title: "Coders Junction",
      category: "Development Project",
      description:
        "A collaborative development project involving programming modules, project workflows, and manual testing.",
      technologies: ["Java", "Web Development", "Manual Testing"]
    },
    {
      number: "04",
      title: "Personal Developer Portfolio",
      category: "Portfolio Website",
      description:
        "A personal portfolio website showcasing technical skills, academic background, and development projects.",
      technologies: ["React.js", "JavaScript", "CSS"]
    }
  ];

  return (
    <section className="section projects-section" id="projects">
      <div className="section-heading">
        <p>MY RECENT WORK</p>
        <h2>Featured Projects</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>
            <div className="project-top">
              <span>{project.number}</span>
              <span>{project.category}</span>
            </div>

            <div className="project-visual">
              <span>SK.</span>
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// EDUCATION — INTERACTIVE BIKE JOURNEY
function Education() {
  const [activeIndex, setActiveIndex] = useState(0);

  const education = [
    {
      level: "SSC",
      course: "Secondary School Certificate",
      institution: "ZP High School",
      duration: "2019",
      score: "80%",
      description:
        "The beginning of my academic journey. This stage built the foundation for my learning and future ambitions.",
      short: "The Beginning",
      location: "01"
    },
    {
      level: "Intermediate",
      course: "Physics, Chemistry & Mathematics",
      institution: "TSMS Junior College",
      duration: "2019–2021",
      score: "77%",
      description:
        "A step forward in my academic journey, strengthening my analytical thinking and problem-solving foundation.",
      short: "Building Knowledge",
      location: "02"
    },
    {
      level: "B.Tech",
      course: "Electronics & Communication Engineering",
      institution: "TKR",
      duration: "2021–2025",
      score: "67%",
      description:
        "My engineering journey helped me develop technical knowledge, explore software development, and work on practical projects.",
      short: "The Destination",
      location: "03"
    }
  ];

  const activeEducation = education[activeIndex];
  const positions = [8, 50, 92];

  const goPrevious = () => {
    setActiveIndex((current) => Math.max(0, current - 1));
  };

  const goNext = () => {
    setActiveIndex((current) =>
      Math.min(education.length - 1, current + 1)
    );
  };

  return (
    <section className="bike-education" id="education">
      <div className="bike-heading">
        <span>THE ROAD THAT SHAPED ME</span>
        <h2>
          My Academic <strong>Journey.</strong>
        </h2>
        <p>
          Every milestone has a story. Take a ride through my educational
          journey and explore the experiences that brought me here.
        </p>
      </div>

      <div className="edu-journey">
        <div className="edu-road">
          <div className="edu-road-glow"></div>
          <div className="edu-road-line"></div>
          <div className="edu-road-center"></div>

          {education.map((item, index) => (
            <button
              type="button"
              key={item.level}
              className={`edu-checkpoint ${
                activeIndex === index ? "active" : ""
              }`}
              style={{
                "--milestone-x": `${positions[index]}%`,
                "--milestone-y": `${index * 50}%`
              }}
              onClick={() => setActiveIndex(index)}
              aria-label={`View ${item.level} education`}
              aria-pressed={activeIndex === index}
            >
              <span className="edu-checkpoint-number">
                {item.location}
              </span>
            </button>
          ))}

          <div
            className="edu-bike"
            style={{
              "--bike-x": `${positions[activeIndex]}%`,
              "--bike-y": `${activeIndex * 50}%`
            }}
            aria-hidden="true"
          >
            🏍️
          </div>
        </div>
      </div>

      <div className="edu-road-labels">
        {education.map((item, index) => (
          <button
            type="button"
            key={item.level}
            className={`edu-road-label ${
              activeIndex === index ? "active" : ""
            }`}
            onClick={() => setActiveIndex(index)}
            aria-pressed={activeIndex === index}
          >
            <span>{item.duration}</span>
            <strong>{item.level}</strong>
            <small>{item.short}</small>
          </button>
        ))}
      </div>

      <div className="edu-detail-card" key={activeIndex}>
        <div className="edu-detail-top">
          <div>
            <span className="edu-detail-label">
              MILESTONE {activeEducation.location}
            </span>
            <h3>{activeEducation.level}</h3>
            <p>{activeEducation.course}</p>
          </div>

          <div className="edu-score">
            <span>ACADEMIC SCORE</span>
            <strong>{activeEducation.score}</strong>
          </div>
        </div>

        <div className="edu-detail-divider"></div>

        <div className="edu-detail-bottom">
          <div>
            <span>INSTITUTION</span>
            <strong>{activeEducation.institution}</strong>
          </div>

          <div>
            <span>YEAR</span>
            <strong>{activeEducation.duration}</strong>
          </div>
        </div>

        <p className="edu-description">
          {activeEducation.description}
        </p>

        <div className="edu-card-controls">
          <button
            type="button"
            onClick={goPrevious}
            disabled={activeIndex === 0}
          >
            ← Previous
          </button>

          <span>
            0{activeIndex + 1} / 0{education.length}
          </span>

          <button
            type="button"
            onClick={goNext}
            disabled={activeIndex === education.length - 1}
          >
            Next milestone →
          </button>
        </div>
      </div>

      <div className="edu-finish-message">
        <span>✦</span>
        <p>The journey continues. There is always more to learn.</p>
        <span>✦</span>
      </div>
    </section>
  );
}

// RESUME
function Resume() {
  return (
    <section className="resume-section" id="resume">
      <div className="resume-content">
        <span className="resume-label">MY RESUME</span>

        <h2>
          Want to know more
          <br />
          <span>about my journey?</span>
        </h2>

        <p>
          Explore my education, technical skills,
          projects and achievements in detail.
        </p>

        <a
          href="/sanjana_kumbam_resume_2026.pdf"
          className="resume-download"
          download="sanjana_kumbam_resume_2026.pdf"
        >
          <span>↓</span>
          Download My Resume
        </a>
      </div>
    </section>
  );
}

// MAIN APP
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Resume />
    </>
  );
}

export default App;
