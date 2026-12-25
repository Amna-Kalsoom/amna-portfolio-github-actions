
import './style.css'

document.querySelector('#app').innerHTML = `
  <header class="navbar">
    <a href="#" class="logo">Amna<span>.</span></a>

    <nav>
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <section id="home" class="hero">
    <div class="hero-content">
      <p class="tag">HELLO, I'M</p>
      <h1>Amna <span>Kalsoom</span></h1>
      <h2>Computer Science Student & Aspiring Developer</h2>
      <p>
        I am passionate about building useful digital solutions,
        learning new technologies and turning ideas into reality.
      </p>
      <div class="hero-buttons">
        <a href="#projects" class="btn">Explore My Work</a>
        <a href="#contact" class="btn outline">Contact Me</a>
      </div>
    </div>
    <div class="hero-card">
      <div class="avatar">AK</div>
      <h3>Amna Kalsoom</h3>
      <p>BS Computer Science</p>
      <p>Riphah International University</p>
    </div>
  </section>

  <section id="about" class="section">
    <p class="tag">GET TO KNOW ME</p>
    <h2>About <span>Me</span></h2>
    <p class="description">
      I am a Computer Science student at Riphah International University,
      interested in web development, mobile applications and artificial
      intelligence. I enjoy learning through practical projects and
      continuously improving my technical skills.
    </p>
  </section>

  <section id="skills" class="section">
    <p class="tag">WHAT I WORK WITH</p>
    <h2>My <span>Skills</span></h2>
    <div class="skills-grid">
      <div class="skill">HTML</div>
      <div class="skill">CSS</div>
      <div class="skill">JavaScript</div>
      <div class="skill">Bootstrap</div>
      <div class="skill">PHP</div>
      <div class="skill">Flutter</div>
      <div class="skill">Dart</div>
      <div class="skill">Firebase</div>
      <div class="skill">Python</div>
      <div class="skill">C++</div>
      <div class="skill">Git & GitHub</div>
      <div class="skill">Prompt Engineering</div>
    </div>
  </section>

  <section id="projects" class="section">
    <p class="tag">MY RECENT WORK</p>
    <h2>My <span>Projects</span></h2>
    <div class="projects-grid">
      <article class="project-card">
        <h3>ClosetIQ</h3>
        <p>
          An AI-powered smart wardrobe and intelligent outfit
          recommendation mobile application.
        </p>
        <span>Flutter · Python · AI</span>
      </article>

      <article class="project-card">
        <h3>Tourist Website</h3>
        <p>
          A website designed to present tourist destinations
          and useful travel information.
        </p>
        <span>HTML · CSS · JavaScript</span>
      </article>

      <article class="project-card">
        <h3>Quiz Game</h3>
        <p>
          A C++ quiz application that uses file handling
          to manage quiz information.
        </p>
        <span>C++ · File Handling</span>
      </article>

      <article class="project-card">
        <h3>Committee Application</h3>
        <p>
          A digital committee management application
          for managing installments and related activities.
        </p>
        <span>Flutter · Firebase</span>
      </article>
    </div>
  </section>

  <section id="contact" class="section contact">
    <p class="tag">LET'S CONNECT</p>
    <h2>Contact <span>Me</span></h2>
    <p>Interested in connecting or discussing a project?</p>
    <a href="mailto:your-email@example.com" class="btn">Send Me an Email</a>
  </section>

  <footer>
    <p>© 2026 Amna Kalsoom. All Rights Reserved.</p>
  </footer>
`
this is an intentional error;