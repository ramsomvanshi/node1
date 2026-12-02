
const express = require('express')

const app = express()
const port = process.env.PORT || 3000

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#080d18">
<title>DevOps CI/CD Project | Ramdev Somawanshi</title>

<style>
:root {
  --bg:#080d18;
  --panel:#101a2a;
  --panel-light:#142238;
  --line:#263750;
  --white:#edf4ff;
  --muted:#93a4bb;
  --blue:#70adff;
  --green:#55dba4;
}

* { box-sizing:border-box; margin:0; padding:0; }
html { scroll-behavior:smooth; }

body {
  background:var(--bg);
  color:var(--white);
  font-family:Inter,"Segoe UI",Arial,sans-serif;
  line-height:1.6;
}

a { color:inherit; text-decoration:none; }

.container {
  width:min(1080px,90%);
  margin:auto;
}

header {
  height:70px;
  border-bottom:1px solid var(--line);
  display:flex;
  align-items:center;
}

.nav {
  display:flex;
  align-items:center;
  justify-content:space-between;
}

.logo {
  font-weight:800;
  font-size:17px;
  letter-spacing:-.5px;
}

.logo span { color:var(--blue); }

.nav-links {
  display:flex;
  gap:25px;
  color:var(--muted);
  font-size:12px;
}

.nav-links a:hover { color:var(--blue); }

.hero {
  padding:85px 0 65px;
  max-width:790px;
}

.eyebrow {
  display:inline-flex;
  gap:9px;
  align-items:center;
  border:1px solid var(--line);
  background:var(--panel);
  color:var(--green);
  padding:6px 13px;
  border-radius:30px;
  font-size:10px;
  letter-spacing:1.2px;
}

h1 {
  font-size:clamp(44px,7vw,76px);
  line-height:1.08;
  letter-spacing:-3px;
  margin:24px 0 19px;
}

h1 span { color:var(--blue); }

.hero-description {
  color:var(--muted);
  max-width:660px;
  font-size:15px;
}

.hero-description strong { color:var(--white); }

.actions {
  display:flex;
  flex-wrap:wrap;
  gap:12px;
  margin-top:27px;
}

.button {
  display:inline-flex;
  gap:9px;
  align-items:center;
  padding:10px 16px;
  border:1px solid var(--line);
  border-radius:7px;
  font-size:12px;
  font-weight:650;
  transition:.2s;
}

.button:hover {
  border-color:var(--blue);
  transform:translateY(-2px);
}

.button-primary {
  background:var(--blue);
  color:#08111f;
  border-color:var(--blue);
}

section { padding:36px 0; }

.section-heading { margin-bottom:22px; }

.section-heading h2 {
  font-size:23px;
  letter-spacing:-.7px;
}

.section-heading p {
  color:var(--muted);
  font-size:12px;
  margin-top:4px;
}

.pipeline {
  display:grid;
  grid-template-columns:repeat(6,1fr);
  gap:11px;
}

.stage {
  position:relative;
  background:var(--panel);
  border:1px solid var(--line);
  border-radius:11px;
  padding:17px 12px;
  min-height:148px;
  transition:.2s;
}

.stage:hover {
  border-color:var(--blue);
  transform:translateY(-3px);
}

.stage:not(:last-child)::after {
  content:"→";
  position:absolute;
  right:-13px;
  top:44%;
  color:var(--blue);
  z-index:2;
  font-size:18px;
}

.stage-icon {
  font-size:25px;
  margin-bottom:12px;
}

.stage h3 {
  font-size:12px;
  margin-bottom:5px;
}

.stage p {
  font-size:10px;
  line-height:1.5;
  color:var(--muted);
}

.stage-label {
  color:var(--green);
  font-size:9px;
  display:block;
  margin-top:12px;
  letter-spacing:.8px;
}

.architecture {
  background:var(--panel);
  border:1px solid var(--line);
  border-radius:13px;
  padding:24px;
}

.architecture-flow {
  display:flex;
  justify-content:center;
  align-items:center;
  gap:12px;
  flex-wrap:wrap;
}

.arch-node {
  min-width:125px;
  background:var(--panel-light);
  border:1px solid var(--line);
  border-radius:9px;
  padding:15px;
  text-align:center;
}

.arch-node .emoji { font-size:24px; }

.arch-node h3 {
  font-size:12px;
  margin-top:7px;
}

.arch-node p {
  color:var(--muted);
  font-size:10px;
}

.arch-arrow {
  color:var(--blue);
  font-size:20px;
}

.work-list {
  display:grid;
  grid-template-columns:repeat(2,1fr);
  gap:12px;
}

.work-item {
  display:flex;
  gap:14px;
  padding:17px;
  background:var(--panel);
  border:1px solid var(--line);
  border-radius:9px;
}

.work-emoji {
  width:36px;
  height:36px;
  flex:0 0 36px;
  display:grid;
  place-items:center;
  background:var(--panel-light);
  border-radius:9px;
  font-size:18px;
}

.work-item h3 {
  font-size:13px;
  margin-bottom:3px;
}

.work-item p {
  font-size:11px;
  color:var(--muted);
}

.tech-card {
  background:var(--panel);
  border:1px solid var(--line);
  border-radius:12px;
  padding:22px;
}

.tech-list {
  display:flex;
  flex-wrap:wrap;
  gap:9px;
}

.tech {
  display:inline-flex;
  align-items:center;
  gap:7px;
  padding:7px 11px;
  background:var(--panel-light);
  border:1px solid var(--line);
  border-radius:6px;
  color:#dce8fa;
  font-size:11px;
}

.health-card {
  background:var(--panel);
  border:1px solid var(--line);
  border-radius:11px;
  padding:19px;
}

.health-card p {
  color:var(--muted);
  font-size:12px;
  margin-bottom:12px;
}

.endpoint {
  background:#091321;
  border:1px solid var(--line);
  border-radius:7px;
  padding:12px;
  color:var(--green);
  font:12px Consolas,monospace;
}

footer {
  margin-top:45px;
  padding:25px 0;
  text-align:center;
  border-top:1px solid var(--line);
  color:var(--muted);
  font-size:11px;
}

@media(max-width:850px) {
  .pipeline { grid-template-columns:repeat(3,1fr); }
  .stage:nth-child(3)::after { display:none; }
}

@media(max-width:600px) {
  .hero { padding:60px 0 40px; }
  h1 { letter-spacing:-2px; }
  .nav-links { gap:12px; font-size:10px; }
  .pipeline { grid-template-columns:repeat(2,1fr); }
  .stage:nth-child(3)::after { display:block; }
  .stage:nth-child(even)::after { display:none; }
  .work-list { grid-template-columns:1fr; }
  .architecture-flow { flex-direction:column; }
  .arch-arrow { transform:rotate(90deg); }
}
</style>
</head>

<body>

<header>
  <div class="container nav">
    <a class="logo" href="#">RAMDEV<span>.</span>DEVOPS</a>
    <nav class="nav-links">
      <a href="#pipeline">Pipeline</a>
      <a href="#architecture">Architecture</a>
      <a href="#work">My Work</a>
    </nav>
  </div>
</header>

<main class="container">

  <div class="hero">
    <div class="eyebrow">🚀 &nbsp; DEVOPS ENGINEERING PROJECT</div>

    <h1>Code. Build.<br><span>Deploy. Repeat.</span></h1>

    <p class="hero-description">
      Hi, I'm <strong>Ramdev Somawanshi</strong>.
      This project demonstrates an end-to-end Node.js CI/CD workflow,
      combining automated quality checks, testing, Docker containerization
      and cloud deployment using AWS EC2.
    </p>

    <div class="actions">
      <a class="button button-primary"
         href="https://github.com/ramsomvanshi/node1"
         target="_blank" rel="noopener">💻 GitHub Repository ↗</a>

      <a class="button"
         href="https://hub.docker.com/r/ramsomvanshi/node1"
         target="_blank" rel="noopener">🐳 Docker Hub ↗</a>
    </div>
  </div>

  <section id="pipeline">
    <div class="section-heading">
      <h2>⚡ CI/CD Pipeline</h2>
      <p>Six stages that take the application from code to cloud.</p>
    </div>

    <div class="pipeline">

      <article class="stage">
        <div class="stage-icon">💻</div>
        <h3>Source Code</h3>
        <p>Node.js project managed in GitHub.</p>
        <span class="stage-label">01 / SOURCE</span>
      </article>

      <article class="stage">
        <div class="stage-icon">⚙️</div>
        <h3>GitHub Actions</h3>
        <p>Workflow automatically starts on main branch push.</p>
        <span class="stage-label">02 / AUTOMATION</span>
      </article>

      <article class="stage">
        <div class="stage-icon">🧪</div>
        <h3>Quality & Tests</h3>
        <p>ESLint and automated endpoint tests.</p>
        <span class="stage-label">03 / VALIDATION</span>
      </article>

      <article class="stage">
        <div class="stage-icon">🐳</div>
        <h3>Docker Build</h3>
        <p>Multi-stage image with production dependencies.</p>
        <span class="stage-label">04 / CONTAINER</span>
      </article>

      <article class="stage">
        <div class="stage-icon">📦</div>
        <h3>Docker Hub</h3>
        <p>Version, commit SHA and latest image tags.</p>
        <span class="stage-label">05 / PUBLISH</span>
      </article>

      <article class="stage">
        <div class="stage-icon">☁️</div>
        <h3>AWS EC2</h3>
        <p>Remote deployment and health verification.</p>
        <span class="stage-label">06 / DEPLOY</span>
      </article>

    </div>
  </section>

  <section id="architecture">
    <div class="section-heading">
      <h2>🏗️ Deployment Architecture</h2>
      <p>How the components work together in the delivery process.</p>
    </div>

    <div class="architecture">
      <div class="architecture-flow">

        <div class="arch-node">
          <div class="emoji">👨‍💻</div>
          <h3>Developer</h3>
          <p>Code changes</p>
        </div>

        <div class="arch-arrow">→</div>

        <div class="arch-node">
          <div class="emoji">🐙</div>
          <h3>GitHub</h3>
          <p>Source repository</p>
        </div>

        <div class="arch-arrow">→</div>

        <div class="arch-node">
          <div class="emoji">⚙️</div>
          <h3>Actions</h3>
          <p>CI/CD workflow</p>
        </div>

        <div class="arch-arrow">→</div>

        <div class="arch-node">
          <div class="emoji">🐳</div>
          <h3>Docker Hub</h3>
          <p>Image registry</p>
        </div>

        <div class="arch-arrow">→</div>

        <div class="arch-node">
          <div class="emoji">☁️</div>
          <h3>AWS EC2</h3>
          <p>Application host</p>
        </div>

      </div>
    </div>
  </section>

  <section id="work">
    <div class="section-heading">
      <h2>🛠️ What I Implemented</h2>
      <p>The engineering work completed in this project.</p>
    </div>

    <div class="work-list">

      <article class="work-item">
        <div class="work-emoji">🟢</div>
        <div>
          <h3>Node.js Application</h3>
          <p>Built an Express application with a homepage and health API.</p>
        </div>
      </article>

      <article class="work-item">
        <div class="work-emoji">🔍</div>
        <div>
          <h3>Code Quality</h3>
          <p>Configured ESLint to validate the JavaScript source code.</p>
        </div>
      </article>

      <article class="work-item">
        <div class="work-emoji">🧪</div>
        <div>
          <h3>Automated Testing</h3>
          <p>Created homepage and health endpoint tests using Supertest.</p>
        </div>
      </article>

      <article class="work-item">
        <div class="work-emoji">🐳</div>
        <div>
          <h3>Multi-stage Docker</h3>
          <p>Separated testing and production dependencies in the Dockerfile.</p>
        </div>
      </article>

      <article class="work-item">
        <div class="work-emoji">🏷️</div>
        <div>
          <h3>Docker Image Versioning</h3>
          <p>Prepared semantic version, Git SHA and latest tags.</p>
        </div>
      </article>

      <article class="work-item">
        <div class="work-emoji">🔄</div>
        <div>
          <h3>CI/CD Automation</h3>
          <p>Configured four GitHub Actions jobs for quality, build, publish and deployment.</p>
        </div>
      </article>

      <article class="work-item">
        <div class="work-emoji">☁️</div>
        <div>
          <h3>AWS Deployment</h3>
          <p>Configured SSH-based deployment to an EC2 instance.</p>
        </div>
      </article>

      <article class="work-item">
        <div class="work-emoji">❤️</div>
        <div>
          <h3>Health Verification</h3>
          <p>Added an application health check after container deployment.</p>
        </div>
      </article>

    </div>
  </section>

  <section>
    <div class="section-heading">
      <h2>🧰 Technology Stack</h2>
      <p>Tools and technologies used throughout the project.</p>
    </div>

    <div class="tech-card">
      <div class="tech-list">
        <span class="tech">🟢 Node.js</span>
        <span class="tech">🚀 Express.js</span>
        <span class="tech">🧹 ESLint</span>
        <span class="tech">🧪 Supertest</span>
        <span class="tech">🐳 Docker</span>
        <span class="tech">📦 Docker Hub</span>
        <span class="tech">🐙 GitHub</span>
        <span class="tech">⚙️ GitHub Actions</span>
        <span class="tech">☁️ AWS EC2</span>
        <span class="tech">🐧 Linux</span>
        <span class="tech">🔐 SSH</span>
      </div>
    </div>
  </section>

  <section>
    <div class="section-heading">
      <h2>❤️ Application Health</h2>
      <p>Health endpoint configured for application verification.</p>
    </div>

    <div class="health-card">
      <p>Endpoint used by the application and deployment workflow:</p>
      <div class="endpoint">GET /health</div>
    </div>
  </section>

</main>

<footer>
  <div class="container">
    Built with 💙 by <strong>Ramdev Somawanshi</strong>
    <br>Node.js • Docker • GitHub Actions • AWS
  </div>
</footer>

</body>
</html>`)
})

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Application is healthy'
  })
})

if (require.main === module) {
  app.listen(port, '0.0.0.0', () => {
    console.log(`Example app listening on port ${port}`)
  })
}

module.exports = app
