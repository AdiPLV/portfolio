import OjtExperienceGallery from "../components/OjtExperienceGallery";

const technicalSkills = [
  {
    title: "Languages",
    items: ["C#", "Java", "Python", "JavaScript", "PHP", "HTML", "CSS"],
  },
  {
    title: "Database",
    items: ["MySQL", "SSMS", "MongoDB"],
  },
  {
    title: "Tools",
    items: ["GitHub", "VSCode", "Cursor", "Docker", "Copilot", "Claude"],
  },
  {
    title: "Multimedia",
    items: ["Photoshop", "Canva", "CapCut", "Figma", "Draw.io", "Adobe"],
  },
  {
    title: "OS",
    items: ["Windows", "Raspberry Pi OS", "Linux (Bazzite)"],
  },
];

const ojtExperiences = [
  {
    name: "BSU Nasugbu",
    image: "/ojt/BATSU.png",
    description: "From orienting to guiding the Faculty in an immersive Virtual Reality Training.",
  },
  {
    name: "DLSU Benilde",
    image: "/ojt/LCUP.jpg",
    description: "Market and promotion of Ediphi modules to DLSU clients.",
  },
  {
    name: "LPU Batangas",
    image: "/ojt/LPUB.png",
    description: "Providing technical support and guidance to students in Virtual Reality Training.",
  },
  {
    name: "LPU Cavite",
    image: "/ojt/LPUC.png",
    description: "Providing technical support and guidance to students in Virtual Reality Training.",
  },
];

const certificatePlaceholders = [
  {
    id: "c1",
    title: "Strategic Project Management:",
    file: "/certificates/cert1.png",
    description: "Aligning Projects with Organizational Goals",
  },
  {
    id: "c2",
    title: "Press Start to Level Up:",
    file: "/certificates/cert2.png",
    description: "Best Practices in Game Testing",
  },
  {
    id: "c3",
    title: "Launch Your Tech Career:",
    file: "/certificates/cert3.png",
    description: "The High-Demand Skillset of a Full Stack Web Developer",
  },
  {
    id: "c4",
    title: "Securing Connections:",
    file: "/certificates/cert4.png",
    description: "Strategies for Cybersecurity and Network Operations",
  },
];

export default function Page() {
  return (
    <main className="page-shell" id="top">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <section className="hero">
        <header className="topbar">
          <a className="brand-lockup" href="#top" aria-label="Back to introduction">
            <span className="brand-mark">JAC</span>
          </a>
          <nav aria-label="Primary" className="nav-links">
            <a href="#experience">OJT Experience</a>
            <a href="#certificates">Certificates</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <div className="hero-grid">
          <div className="portrait-card" aria-label="Portrait placeholder">
              <div className="portrait-frame">
                <picture>
                    <img src="/portrait.png" alt="Jeremy Cacho portrait" className="portrait-img" />
                    </picture>
                </div>
            
          </div>

          <div className="hero-copy">
            <p className="eyebrow">Portfolio / 2026</p>
            <h1>Hi! I&apos;m Jeremy Adrian</h1>
            <p className="subhead">A BS Information Technology student</p>

            <div className="hero-focus" aria-label="Areas of focus">
              <span>Web development</span>
              <span>Database systems</span>
              <span>Creative technology</span>
            </div>

            <div className="meta-stack">
              <span>Pamantasan ng Lungsod ng Valenzuela • College</span>
              <span>Valenzuela City, Philippines</span>
            </div>

            <div className="hero-social" aria-label="Quick links">
              <a className="social-link social-link-primary" href="/cv.pdf" target="_blank" rel="noreferrer">
                Get CV
              </a>
              <a className="social-link" href="https://github.com/AdiPLV" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="social-link" href="https://www.linkedin.com/in/jeremycacho/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>


              
          </div>
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-heading">
          <p className="section-label">OJT Experience</p>
          <h2>Train, Above and Beyond!</h2>
        </div>

        <OjtExperienceGallery experiences={ojtExperiences} />
      </section>

      <section className="certificates-section" id="certificates">
        <div className="section-heading">
          <p className="section-label">Certificates</p>
          <h2>My Certificates</h2>
        </div>

        <div className="certificate-grid">
          {certificatePlaceholders.map((certificate) => (
            <article className="certificate-card" key={certificate.id}>
              <div className="certificate-preview">
                <a href={certificate.file} target="_blank" rel="noreferrer">
                  <img src={certificate.file} alt={certificate.title} className="certificate-img" />
                </a>
              </div>
              <h3>{certificate.title}</h3>
              <p>{certificate.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-feature" id="about">
        <div className="about-visual">
          <img
            src="/aboutmeselfie.png"
            alt="Jeremy Cacho taking a photo with a camera"
            className="about-image"
          />
          <span className="about-mark">JAC</span>
          <span className="about-pill about-pill-one">Web systems</span>
          <span className="about-pill about-pill-two">Database</span>
          <span className="about-pill about-pill-three">Creative tech</span>
          <p className="about-visual-caption">
            Building useful digital experiences with curiosity and intention.
          </p>
        </div>

        <article className="about-copy">
          <p className="section-label">A little about me</p>
          <h2>Technology with a human side.</h2>
          <p>
            I’m Jeremy, a BS Information Technology student who enjoys turning ideas into
            practical, well-structured systems. I’m especially interested in web development,
            database management, and the details that make a product easier to use.
          </p>
          <p>
            From capstone work to collaborative projects, I’m always looking for ways to learn
            faster, solve problems clearly, and create work that has a real purpose.
          </p>
          <a className="about-link" href="#contact">
            Let’s build something useful <span aria-hidden="true">↗</span>
          </a>
        </article>
      </section>

      <section className="skills-section" id="skills">
        <div className="section-heading">
          <p className="section-label">Technical Skills</p>
          <h2>TECHSTACK</h2>
        </div>

        <div className="skills-grid">
          {technicalSkills.map((group) => (
            <article className="skill-group-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="chip-cloud">
                {group.items.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="contact-card" id="contact">
        <div className="contact-main">
          <div className="contact-copy">
            <p className="section-label">Let’s connect</p>
            <h2>Have an opportunity or idea in mind?</h2>
            <p className="contact-note">
              I’m open to OJT opportunities, collaboration, and projects that make a difference.
            </p>
          </div>

          <div className="contact-actions">
            <a className="button button-solid" href="mailto:jeremyadriancacho1@gmail.com">
              jeremyadriancacho1@gmail.com <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-ghost" href="https://github.com/AdiPLV" target="_blank" rel="noreferrer">
              Visit my GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="contact-bottom">
          <a className="footer-brand" href="#top" aria-label="Jeremy Adrian Cacho, back to top">
            JAC<span>.</span>
          </a>
          <p>Thanks for stopping by.</p>
          <a className="back-to-top" href="#top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </main>
  );
}