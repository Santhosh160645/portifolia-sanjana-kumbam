
import { useEffect, useRef, useState } from "react";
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

      <a href="mailto:" className="nav-button">
        Contact Me
      </a>
    </nav>
  );
}

// HERO + AI VOICE ASSISTANT
function Hero() {
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState("Not connected");

  const peerConnectionRef = useRef(null);
  const localStreamRef = useRef(null);
  const audioRef = useRef(null);
  const dataChannelRef = useRef(null);

  const stopTalking = () => {
    if (dataChannelRef.current) {
      dataChannelRef.current.close();
      dataChannelRef.current = null;
    }

    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((track) => track.stop());
      localStreamRef.current = null;
    }

    if (peerConnectionRef.current) {
      peerConnectionRef.current.close();
      peerConnectionRef.current = null;
    }

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.srcObject = null;
    }

    setIsConnecting(false);
    setIsConnected(false);
    setConnectionStatus("Disconnected");
  };

  const startTalking = async () => {
    try {
      setIsConnecting(true);
      setConnectionStatus("Requesting microphone permission...");

      // Ask visitor for microphone permission
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true
      });

      localStreamRef.current = stream;

      // Create WebRTC connection
      const peerConnection = new RTCPeerConnection();
      peerConnectionRef.current = peerConnection;

      stream.getTracks().forEach((track) => {
        peerConnection.addTrack(track, stream);
      });

      // Receive AI voice
      peerConnection.ontrack = (event) => {
        if (audioRef.current) {
          audioRef.current.srcObject = event.streams[0];

          audioRef.current.play().catch((error) => {
            console.error("Audio playback error:", error);
          });
        }
      };

      // Monitor connection
      peerConnection.onconnectionstatechange = () => {
        const state = peerConnection.connectionState;

        if (state === "connected") {
          setIsConnected(true);
          setIsConnecting(false);
          setConnectionStatus("Connected! You can speak now.");
        }

        if (state === "failed" || state === "disconnected") {
          setConnectionStatus("Connection interrupted. Please try again.");
        }
      };

      // Create data channel
      const dataChannel = peerConnection.createDataChannel("oai-events");
      dataChannelRef.current = dataChannel;

      dataChannel.onopen = () => {
        setIsConnecting(false);
        setIsConnected(true);
        setConnectionStatus("Connected! You can speak now.");

        // Ask the assistant to greet the visitor
        dataChannel.send(
          JSON.stringify({
            type: "response.create"
          })
        );
      };

      dataChannel.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);

          if (message.type === "error") {
            console.error("OpenAI error:", message);
            setConnectionStatus("AI error. Please try again.");
          }
        } catch (error) {
          console.error("Message parsing error:", error);
        }
      };

      // Create SDP offer
      setConnectionStatus("Creating voice connection...");

      const offer = await peerConnection.createOffer();
      await peerConnection.setLocalDescription(offer);

      // Send SDP offer to our backend
      const response = await fetch("http://localhost:5000/api/session", {
        method: "POST",
        headers: {
          "Content-Type": "application/sdp"
        },
        body: offer.sdp
      });

      const answerSdp = await response.text();

      if (!response.ok) {
        throw new Error(answerSdp || "Unable to connect to voice assistant.");
      }

      // Complete WebRTC connection
      await peerConnection.setRemoteDescription({
        type: "answer",
        sdp: answerSdp
      });

      setConnectionStatus("Establishing voice connection...");

    } catch (error) {
      console.error("Voice assistant error:", error);

      setConnectionStatus(error.message || "Connection failed.");
      stopTalking();
      setConnectionStatus(error.message || "Connection failed.");
    }
  };

  // Clean up microphone and connection when Hero unmounts
  useEffect(() => {
    return () => {
      if (dataChannelRef.current) {
        dataChannelRef.current.close();
      }

      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((track) => track.stop());
      }

      if (peerConnectionRef.current) {
        peerConnectionRef.current.close();
      }
    };
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="availability">
          <span></span> Open to opportunities
        </p>

        <h1>
          Hi, I'm <span>Sanjana Kumbam</span>
        </h1>

        <h2>Java Backend Developer</h2>

        <p>
          A Computer Science and Engineering enthusiast passionate about
          building useful software solutions, learning new technologies,
          and solving problems through code.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            Explore My Work
          </a>

          <a href="#about" className="secondary-button">
            About Me
          </a>
        </div>

        <div className="hero-socials">
          <a href="mailto:" aria-label="Email">
            Email
          </a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
        </div>

        <div className="ai-assistant-button">
          <p>Have questions about my portfolio?</p>
          <button onClick={() => setIsAssistantOpen(true)}>
            🎙️ Talk to Sanjana
          </button>
        </div>
      </div>

      <div className="hero-visual">
        <div className="orbit orbit-one">
          <span className="tech-icon">Java</span>
        </div>

        <div className="orbit orbit-two">
          <span className="tech-icon">SQL</span>
        </div>

        <div className="visual-circle">
          <div className="circle-glow"></div>
          <h2 className="initials">SK<span>.</span></h2>
          <p className="visual-caption">Developer Portfolio</p>
        </div>

        <div className="floating-card card-one">Java</div>
        <div className="floating-card card-two">SQL</div>
      </div>

      {isAssistantOpen && (
        <div className="ai-chat-panel">
          <div className="ai-panel-header">
            <div>
              <h3>Sanjana AI Assistant</h3>
              <p>Your portfolio guide</p>
            </div>

            <button
              onClick={() => {
                stopTalking();
                setIsAssistantOpen(false);
              }}
              aria-label="Close assistant"
            >
              ✕
            </button>
          </div>

          <div className="ai-panel-content">
            <div className="ai-message">
              <p>
                Hello! Welcome to Sanjana's portfolio. I'm her AI assistant.
                Ask me about her education, skills, and projects.
              </p>
            </div>

            <p className="ai-connection-status">
              {connectionStatus}
            </p>

            <button
              className="ai-start-button"
              onClick={startTalking}
              disabled={isConnecting || isConnected}
            >
              {isConnecting
                ? "Connecting..."
                : isConnected
                ? "Connected"
                : "🎙️ Start Talking"}
            </button>

            {(isConnected || isConnecting) && (
              <button
                className="ai-stop-button"
                onClick={stopTalking}
              >
                ⏹ Stop Talking
              </button>
            )}

            <audio ref={audioRef} autoPlay />
          </div>
        </div>
      )}
    </section>
  );
}

// ABOUT
function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-heading">
        <p>GET TO KNOW ME</p>
        <h2>About Me</h2>
      </div>

      <div className="about-grid">
        <div className="about-text">
          <h3>Java Backend Developer</h3>

          <p>
            I'm Sanjana Kumbam, a Computer Science and Engineering graduate
            interested in Java development, backend technologies, and
            building practical applications.
          </p>

          <p>
            I enjoy learning new technologies, improving my programming
            skills, and working on projects that solve real-world problems.
          </p>
        </div>

        <div className="info-card">
          <h3>Personal Details</h3>

          <p><strong>Name:</strong> Sanjana Kumbam</p>
          <p><strong>Degree:</strong> B.Tech - ECE</p>
          <p><strong>College:</strong> TKR</p>
          <p><strong>Graduation:</strong> 2021–2025</p>
          <p><strong>Career Interest:</strong> Java Development</p>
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
      skills: ["Manual Testing", "Test Cases", "Debugging", "VS Code", "Eclipse"]
    },
    {
      title: "Professional Skills",
      skills: ["Problem Solving", "Communication", "Teamwork", "Learning"]
    }
  ];

  return (
    <section className="section skills-section" id="skills">
      <div className="section-heading">
        <p>WHAT I WORK WITH</p>
        <h2>Technical Skills</h2>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div className="skill-card" key={index}>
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
      technologies: ["Java Servlets", "JDBC", "Oracle SQL", "HTML", "CSS"]
    },
    {
      number: "02",
      title: "Navigated.in",
      category: "Web Project",
      description:
        "A web project included in my development portfolio.",
      technologies: ["Web Development"]
    },
    {
      number: "03",
      title: "Coders Junction",
      category: "Development Project",
      description:
        "A project showcasing my interest in programming and software development.",
      technologies: ["Programming", "Web Development"]
    },
    {
      number: "04",
      title: "Personal Developer Portfolio",
      category: "Portfolio Website",
      description:
        "A personal portfolio website presenting my background, skills, projects, and an AI voice assistant.",
      technologies: ["React.js", "JavaScript", "CSS", "Node.js"]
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

// EDUCATION
function Education() {
  const education = [
    {
      level: "B.Tech",
      course: "Electronics & Communication Engineering",
      institution: "TKR",
      duration: "2021–2025",
      score: "67%"
    },
    {
      level: "Intermediate",
      course: "Physics, Chemistry & Mathematics",
      institution: "TSMS Junior College",
      duration: "2019–2021",
      score: "77%"
    },
    {
      level: "SSC",
      course: "Secondary School Certificate",
      institution: "ZP High School",
      duration: "2019",
      score: "80%"
    }
  ];

  return (
    <section className="section education-section" id="education">
      <div className="section-heading">
        <p>MY ACADEMIC JOURNEY</p>
        <h2>Education</h2>
      </div>

      <div className="education-list">
        {education.map((item, index) => (
          <div className="education-card" key={item.level}>
            <div className="education-number">
              0{index + 1}
            </div>

            <div className="education-details">
              <h3>{item.level}</h3>
              <h4>{item.course}</h4>
              <p>{item.institution}</p>
              <span>{item.duration}</span>
            </div>

            <div className="education-score">
              {item.score}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Resume() {
  return (
    <section className="resume-section" id="resume">
      <div className="resume-content">
        <span className="resume-label">MY RESUME</span>

        <h2>
          Want to know more <br />
          <span>about my journey?</span>
        </h2>

        <p>
          Explore my education, technical skills,
          projects and achievements in detail.
        </p>

        <a
          href="/Sanjana-Kumbam-Resume.pdf"
          className="resume-download"
          download="Sanjana-Kumbam-Resume.pdf"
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