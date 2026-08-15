import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileText,
  Search,
  Sparkles,
  Target,
  Upload,
} from "lucide-react";
import "./App.css";

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          <div className="logo-icon">
            <FileText size={20} />
          </div>
          <span>ResumeAI</span>
        </div>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </div>

        <button className="nav-button">
          Get Started
          <ArrowRight size={17} />
        </button>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="badge">
              <Sparkles size={15} />
              AI-powered resume intelligence
            </div>

            <h1>
              Turn your resume into your
              <span> career advantage.</span>
            </h1>

            <p className="hero-description">
              Analyze your resume with AI, discover skill gaps, improve your
              ATS score, and find out how well you match your dream job.
            </p>

            <div className="hero-actions">
              <button className="primary-button">
                Analyze My Resume
                <ArrowRight size={18} />
              </button>

              <button className="secondary-button">
                See how it works
              </button>
            </div>

            <div className="trust-row">
              <div>
                <CheckCircle2 size={17} />
                Free to analyze
              </div>
              <div>
                <CheckCircle2 size={17} />
                AI-powered insights
              </div>
              <div>
                <CheckCircle2 size={17} />
                Instant results
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="dashboard-card">
              <div className="card-header">
                <div>
                  <span className="small-label">RESUME ANALYSIS</span>
                  <h3>Software Engineer Resume</h3>
                </div>

                <div className="status-dot"></div>
              </div>

              <div className="score-section">
                <div className="score-circle">
                  <strong>87</strong>
                  <span>/100</span>
                </div>

                <div className="score-info">
                  <span className="score-label">Excellent resume</span>
                  <p>Your resume is highly competitive.</p>
                </div>
              </div>

              <div className="analysis-grid">
                <div className="analysis-item">
                  <div className="analysis-icon">
                    <BarChart3 size={18} />
                  </div>

                  <div>
                    <span>ATS Score</span>
                    <strong>92%</strong>
                  </div>
                </div>

                <div className="analysis-item">
                  <div className="analysis-icon">
                    <Target size={18} />
                  </div>

                  <div>
                    <span>Job Match</span>
                    <strong>84%</strong>
                  </div>
                </div>
              </div>

              <div className="skills-section">
                <div className="section-title">
                  <span>Detected skills</span>
                  <span className="skill-count">12 skills</span>
                </div>

                <div className="skills">
                  <span>Python</span>
                  <span>React</span>
                  <span>FastAPI</span>
                  <span>SQL</span>
                  <span>Git</span>
                  <span>+7</span>
                </div>
              </div>
            </div>

            <div className="floating-card match-card">
              <div className="floating-icon">
                <Target size={18} />
              </div>

              <div>
                <span>Job Match</span>
                <strong>84%</strong>
              </div>
            </div>

            <div className="floating-card ai-card">
              <div className="floating-icon">
                <Sparkles size={18} />
              </div>

              <div>
                <span>AI Insight</span>
                <strong>3 improvements</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="stats">
          <div>
            <strong>100+</strong>
            <span>Resume signals analyzed</span>
          </div>

          <div>
            <strong>20+</strong>
            <span>Skills detected automatically</span>
          </div>

          <div>
            <strong>ATS</strong>
            <span>Compatibility analysis</span>
          </div>

          <div>
            <strong>AI</strong>
            <span>Personalized recommendations</span>
          </div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <span className="eyebrow">POWERFUL FEATURES</span>

            <h2>Everything you need to build a stronger resume.</h2>

            <p>
              Go beyond a simple resume checker. Get actionable insights that
              help you understand and improve your profile.
            </p>
          </div>

          <div className="feature-grid">
            <FeatureCard
              icon={<BarChart3 />}
              title="Resume Score"
              description="Get a comprehensive score based on structure, skills, experience, and ATS compatibility."
            />

            <FeatureCard
              icon={<Search />}
              title="AI Analysis"
              description="Understand how an intelligent system interprets your resume and identifies strengths."
            />

            <FeatureCard
              icon={<Target />}
              title="Job Matching"
              description="Compare your resume against a job description and discover your match percentage."
            />

            <FeatureCard
              icon={<Sparkles />}
              title="AI Suggestions"
              description="Receive practical recommendations to make your resume clearer, stronger, and more relevant."
            />

            <FeatureCard
              icon={<Upload />}
              title="Easy Upload"
              description="Upload your resume and let the analyzer extract important information automatically."
            />

            <FeatureCard
              icon={<CheckCircle2 />}
              title="Skill Gap Analysis"
              description="Identify missing skills and understand what you can improve for your target role."
            />
          </div>
        </section>

        <section className="how-it-works" id="how-it-works">
          <div className="section-heading">
            <span className="eyebrow">HOW IT WORKS</span>

            <h2>From resume to insights in three steps.</h2>
          </div>

          <div className="steps">
            <Step
              number="01"
              title="Upload your resume"
              description="Upload your PDF or DOCX resume securely through the analyzer."
            />

            <Step
              number="02"
              title="AI analyzes your profile"
              description="Our backend extracts your skills, experience, projects, and other resume signals."
            />

            <Step
              number="03"
              title="Get actionable insights"
              description="Review your score, job match, skill gaps, and personalized recommendations."
            />
          </div>
        </section>

        <section className="cta" id="about">
          <div>
            <span className="eyebrow">READY TO IMPROVE?</span>

            <h2>Give your resume an unfair advantage.</h2>

            <p>
              Upload your resume and discover what recruiters and ATS systems
              may see.
            </p>
          </div>

          <button className="primary-button">
            Analyze My Resume
            <ArrowRight size={18} />
          </button>
        </section>
      </main>

      <footer>
        <div className="logo">
          <div className="logo-icon">
            <FileText size={18} />
          </div>

          <span>ResumeAI</span>
        </div>

        <p>AI-powered resume intelligence for modern job seekers.</p>

        <span>© 2026 ResumeAI</span>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>

      <h3>{title}</h3>

      <p>{description}</p>

      <ArrowRight className="feature-arrow" size={18} />
    </div>
  );
}

function Step({ number, title, description }) {
  return (
    <div className="step">
      <span className="step-number">{number}</span>

      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default App;