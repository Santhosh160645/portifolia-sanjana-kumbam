
import { useEffect, useRef, useState } from 'react';
import './App.css';

// 1. NAVIGATION BAR
function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">SK<span>.</span></a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="mailto:kumbamsanjana849@gmail.com" className="nav-button">
        Let's Talk <span>↗</span>
      </a>
    </nav>
  );
}


function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="availability">
          <span className="status-dot"></span>
          FULL STACK DEVELOPER
        </div>

        <h1>
          Hi, I'm <span>Sanjana</span>
          <br />
          Kumbam.
        </h1>

        <h2>Building applications with Java & technology.</h2>

        <p>
          A passionate developer interested in building reliable,
          database-driven web applications. I enjoy solving problems,
          writing clean code and continuously learning new technologies.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            Explore My Work <span>↗</span>
          </a>

          <a href="#contact" className="secondary-button">
            Get In Touch
          </a>
        </div>

        <div className="hero-socials">
          <a href="mailto:kumbamsanjana849@gmail.com">Email ↗</a>
          <a href="tel:+919390137839">Phone ↗</a>
        </div>
      </div>

      {/* TECHNOLOGY ORBIT */}
      <div className="hero-visual">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>

        <div className="visual-circle">
          <div className="circle-glow"></div>
          <div className="initials">SK<span>.</span></div>
          <div className="visual-caption">
            FULL STACK DEVELOPER
          </div>
          <div className="circle-line"></div>
          <span className="circle-tag">
            BUILD • LEARN • CREATE
          </span>
        </div>

        <div className="tech-icon java-icon">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
            alt="Java"
          />
          <span>Java</span>
        </div>

        <div className="tech-icon sql-icon">
          <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <ellipse cx="24" cy="11" rx="16" ry="6"
              stroke="currentColor" strokeWidth="3" />
            <path d="M8 11v24c0 3.3 7.2 6 16 6s16-2.7 16-6V11"
              stroke="currentColor" strokeWidth="3" />
            <path d="M8 23c0 3.3 7.2 6 16 6s16-2.7 16-6M8 34c0 3.3 7.2 6 16 6s16-2.7 16-6"
              stroke="currentColor" strokeWidth="3" />
          </svg>
          <span>SQL</span>
        </div>

        <div className="tech-icon react-icon">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
            alt="React"
          />
          <span>React</span>
        </div>

        <div className="tech-icon node-icon">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
            alt="Node.js"
          />
          <span>Node.js</span>
        </div>
      </div>
    </section>
  );
}
// 3. ABOUT SECTION
function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-heading">
        <span className="section-label">GET TO KNOW ME</span>
        <h2>About <span>Me</span></h2>
        <p>A little introduction about my journey as a developer.</p>
      </div>

      <div className="about-grid">
        <div className="about-intro">
          <h3>Turning ideas into functional applications.</h3>

          <p>
            I'm Sanjana Kumbam, a developer interested in Java backend
            development and building database-driven web applications.
            I enjoy writing clean code, solving technical problems and
            learning how software works behind the scenes.
          </p>

          <p>
            Through academic and training projects, I've gained experience
            with Java Servlets, JDBC, SQL, web technologies and manual
            testing. I value teamwork, continuous learning and improving
            my development skills.
          </p>
        </div>

        <div className="about-cards">
          <div className="info-card">
            <span className="info-number">01</span>
            <h4>Backend Development</h4>
            <p>Java, JDBC, Servlets and database-driven applications.</p>
          </div>

          <div className="info-card">
            <span className="info-number">02</span>
            <h4>Problem Solving</h4>
            <p>Practising coding challenges and improving logical thinking.</p>
          </div>

          <div className="info-card">
            <span className="info-number">03</span>
            <h4>Team Collaboration</h4>
            <p>Experience coordinating and contributing to team projects.</p>
          </div>

          <div className="info-card">
            <span className="info-number">04</span>
            <h4>Quality Mindset</h4>
            <p>Manual test cases, debugging and attention to detail.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// 4. TECHNICAL SKILLS SECTION
function Skills() {
  const skillGroups = [
    {
      title: 'Programming & Backend',
      skills: ['Java', 'OOP', 'JDBC', 'Java Servlets']
    },
    {
      title: 'Database',
      skills: ['SQL', 'Oracle SQL', 'Database Operations']
    },
    {
      title: 'Frontend Technologies',
      skills: ['HTML', 'CSS', 'JavaScript','React.js','Node.js']
    },
    {
      title: 'Development & Testing',
      skills: ['Manual Testing', 'Test Case Preparation', 'Debugging']
    },
    {
      title: 'Tools',
      skills: ['VS Code', 'Eclipse']
    },
    {
      title: 'Professional Skills',
      skills: ['Problem Solving', 'Team Collaboration', 'Adaptability']
    }
  ];

  return (
    <section className="section skills-section" id="skills">
      <div className="section-heading">
        <span className="section-label">WHAT I WORK WITH</span>
        <h2>Technical <span>Skills</span></h2>
        <p>Technologies and tools I have worked with and learned.</p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div className="skill-card" key={group.title}>
            <span className="info-number">
              0{index + 1}
            </span>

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

// 5. PROJECTS SECTION
function Projects() {
  const projects = [
    {
      number: '01',
      category: 'JAVA BACKEND DEVELOPMENT',
      title: 'Student Registration & Fee Management System',
      description:
        'A database-driven web application designed to manage student registration and fee records. Implemented Java Servlets to handle HTTP requests and JDBC with PreparedStatement for database insertion and retrieval.',
      technologies: ['Java', 'Servlets', 'JDBC', 'Oracle SQL', 'HTML', 'CSS'],
      featured: true
    },
    {
      number: '02',
      category: 'FRONTEND DEVELOPMENT',
      title: 'Navigated.in',
      description:
        'A responsive overseas education consultancy website developed during training. Contributed to team planning, website design, frontend development and user experience improvements.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
      featured: false
    },
    {
      number: '03',
      category: 'TEAM DEVELOPMENT PROJECT',
      title: 'Coders Junction',
      description:
        'A project collaboration platform concept involving user profiles, project posting, bidding and messaging features. Contributed to Java core modules, team coordination and manual test case preparation and execution.',
      technologies: ['Java', 'OOP', 'Manual Testing', 'Web Technologies'],
      featured: false
    },
    {
      number: '04',
      category: 'PERSONAL WEB DEVELOPMENT',
      title: 'Personal Developer Portfolio',
      description:
        'A responsive personal portfolio website built to present professional information, technical skills, projects and achievements. Designed with reusable React components and a modern user interface.',
      technologies: ['React', 'JavaScript', 'CSS', 'Vite', 'Responsive Design'],
      featured: true,
      ongoing: true
    }
  ];

  return (
    <section className="section projects-section" id="projects">
      <div className="section-heading">
        <span className="section-label">MY RECENT WORK</span>
        <h2>Featured <span>Projects</span></h2>
        <p>
          A selection of projects that reflect my learning,
          development experience and technical interests.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article
            className={`project-card ${project.featured ? 'featured-project' : ''}`}
            key={project.number}
          >
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <span className="project-category">{project.category}</span>
            </div>

            <div className="project-visual">
              <span className="project-symbol">
                {project.number === '01' && 'DB'}
                {project.number === '02' && 'WEB'}
                {project.number === '03' && 'DEV'}
                {project.number === '04' && 'SK.'}
              </span>
              <span className="project-decoration"></span>
            </div>

            <div className="project-content">
              <div className="project-title-row">
                <h3>{project.title}</h3>
                {project.ongoing && (
                  <span className="ongoing-label">In Progress</span>
                )}
              </div>

              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function Education() {
  const sectionRef = useRef(null);

  const journey = [
    {
      id: 'ssc',
      stage: '01',
      degree: 'SSC',
      specialization: 'Secondary School Certificate',
      institute: 'ZP High School',
      year: '2019',
      percentage: '80%',
    },
    {
      id: 'inter',
      stage: '02',
      degree: 'Intermediate',
      specialization: 'Physics, Chemistry & Mathematics',
      institute: 'TSMS Junior College',
      year: '2019 – 2021',
      percentage: '77%',
    },
    {
      id: 'btech',
      stage: '03',
      degree: 'B.Tech',
      specialization: 'Electronics & Communication Engineering',
      institute: 'TKR',
      year: '2021 – 2025',
      percentage: '67%',
    },
  ];

  // Bike positions match the centres of the three milestones.
  const bikePositions = [16.6667, 50, 83.3333];

  const [hasStarted, setHasStarted] = useState(false);
  const [activeStop, setActiveStop] = useState(0);
  const [direction, setDirection] = useState(1);
  const [phase, setPhase] = useState('waiting');
  const [motionKey, setMotionKey] = useState(0);

  // Start automatically when the Education section enters the viewport.
  useEffect(() => {
    const section = sectionRef.current;

    if (!section || hasStarted) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
          setActiveStop(0);
          setDirection(1);
          setPhase('outbound');
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, [hasStarted]);

  // Control automatic movement, returning and manual navigation.
  useEffect(() => {
    if (phase === 'outbound') {
      if (activeStop >= 2) {
        setPhase('idle');
        return;
      }

      const timer = setTimeout(() => {
        setActiveStop((current) => Math.min(current + 1, 2));
      }, 2200);

      return () => clearTimeout(timer);
    }

    if (phase === 'returning') {
      const timer = setTimeout(() => {
        setDirection(1);
        setPhase('outbound');
      }, 1100);

      return () => clearTimeout(timer);
    }

    if (phase === 'manual') {
      const timer = setTimeout(() => {
        setDirection(1);
        setPhase('idle');
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [phase, activeStop, motionKey]);

  // Clicking the bike returns it to SSC and starts the journey again.
  const restartJourney = () => {
    setHasStarted(true);
    setDirection(-1);
    setActiveStop(0);
    setPhase('returning');
    setMotionKey((key) => key + 1);
  };

  // Clicking a milestone moves the bike to that location.
  const selectMilestone = (index) => {
    setHasStarted(true);

    if (index === activeStop) {
      setPhase('idle');
      setDirection(1);
      return;
    }

    setDirection(index < activeStop ? -1 : 1);
    setActiveStop(index);
    setPhase('manual');
    setMotionKey((key) => key + 1);
  };

  return (
    <section
      className="bike-education"
      id="education"
      ref={sectionRef}
    >
      <div className="bike-heading">
        <span>MY EDUCATIONAL JOURNEY</span>

        <h2>
          Every Step <strong>Moves Me Forward.</strong>
        </h2>

        <p>
          From my first milestone to becoming an engineer,
          every road taught me something new.
        </p>
      </div>

      <div className="road-journey">

        {/* ROAD AND MOVING BIKE */}
        <div className="road">
          <div className="road-center-line"></div>

          {journey.map((item, index) => (
            <button
              type="button"
              key={item.id}
              className={`road-stop ${
                hasStarted && activeStop >= index
                  ? 'stop-active'
                  : ''
              }`}
              style={{ left: `${bikePositions[index]}%` }}
              onClick={() => selectMilestone(index)}
              aria-label={`Move bike to ${item.degree}`}
              title={`Go to ${item.degree}`}
            >
              <span>{item.stage}</span>
            </button>
          ))}

          <button
            type="button"
            className={`bike ${phase === 'returning' ? 'bike-returning' : ''}`}
            style={{
              left: `${bikePositions[activeStop]}%`,
              transform: `translate(-50%, -50%) scaleX(${direction})`,
            }}
            onClick={restartJourney}
            aria-label="Click to restart the education journey"
            title="Click to restart journey from SSC"
          >
            <span>🏍️</span>
          </button>
        </div>

        {/* EDUCATION DETAILS */}
        <div className="education-stops">
          {journey.map((item, index) => (
            <article
              className={`education-stop ${
                hasStarted && activeStop >= index
                  ? 'is-revealed'
                  : ''
              } ${activeStop === index && hasStarted ? 'is-current' : ''}`}
              key={item.id}
            >
              <button
                type="button"
                className="milestone-select"
                onClick={() => selectMilestone(index)}
                aria-label={`Move bike to ${item.degree}`}
              >
                <span className="stop-pin">{item.stage}</span>
                <span className="milestone-hint">Move bike here</span>
              </button>

              <button
                type="button"
                className="education-info"
                onClick={() => selectMilestone(index)}
              >
                <span className="stop-year">{item.year}</span>

                <h3>{item.degree}</h3>

                <h4>{item.specialization}</h4>

                <p>{item.institute}</p>

                <div className="stop-score">
                  <span>Percentage</span>
                  <strong>{item.percentage}</strong>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      <div className="journey-controls">
        <p>
          {phase === 'outbound' && '🏍️ The journey is in motion...'}
          {phase === 'returning' && '↩ Returning to SSC...'}
          {phase === 'manual' && '📍 Moving to your selected milestone...'}
          {phase === 'idle' && '🏁 Journey paused. Choose a milestone or restart.'}
          {phase === 'waiting' && 'Scroll here to begin the journey.'}
        </p>

        <button type="button" onClick={restartJourney}>
          ↻ Restart from SSC
        </button>
      </div>

      <div className="journey-message">
        <span>🏁</span>
        <p>The journey doesn't end here. The road to learning continues.</p>
      </div>
    </section>
  );
}
// 5. MAIN APPLICATION
function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
    </main>
  );
}

export default App;
