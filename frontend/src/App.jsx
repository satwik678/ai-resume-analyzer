import { useState } from "react";
import "./App.css";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [filename, setFilename] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    setError("");
    setAnalysis(null);

    if (!selectedFile) {
      setFile(null);
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Please upload a PDF or DOCX file.");
      setFile(null);
      return;
    }

    setFile(selectedFile);
  };

  const analyzeResume = async () => {
    if (!file) {
      setError("Please select a PDF or DOCX resume first.");
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(
        `${API_URL}/api/resume/analyze`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        let message = `Server error: ${response.status}`;

        try {
          const errorData = await response.json();

          if (errorData.detail) {
            message = errorData.detail;
          }
        } catch {
          //
        }

        throw new Error(message);
      }

      const data = await response.json();

      console.log("Resume Analysis:", data);

      setFilename(data.filename || file.name);
      setAnalysis(data.analysis);
    } catch (err) {
      console.error("Resume analysis error:", err);

      if (err instanceof TypeError) {
        setError(
          "Could not reach the FastAPI backend. Make sure it is running on port 8000."
        );
      } else {
        setError(
          err.message || "Something went wrong while analyzing the resume."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const resetAnalysis = () => {
    setFile(null);
    setAnalysis(null);
    setFilename("");
    setError("");

    const input = document.getElementById("resume-upload");

    if (input) {
      input.value = "";
    }
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">R</div>
          <span>ResumeAI</span>
        </div>

        <div className="nav-status">
          <span className="status-dot"></span>
          AI Resume Analyzer
        </div>
      </header>

      {!analysis ? (
        <main className="hero">
          <section className="hero-content">
            <div className="badge">
              <span>✦</span>
              Intelligent Resume Analysis
            </div>

            <h1>
              Build a resume that gets
              <span> noticed.</span>
            </h1>

            <p className="hero-description">
              Upload your resume and get an instant ATS-style analysis,
              technical skill detection, strengths, improvements, and
              actionable recommendations.
            </p>

            <div className="upload-card">
              <div className="upload-icon">↑</div>

              <h2>Upload your resume</h2>

              <p>
                Supported formats: PDF and DOCX
              </p>

              <label
                htmlFor="resume-upload"
                className="file-button"
              >
                Choose Resume
              </label>

              <input
                id="resume-upload"
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileChange}
                hidden
              />

              {file && (
                <div className="selected-file">
                  <div className="file-info">
                    <div className="file-icon">📄</div>

                    <div>
                      <strong>{file.name}</strong>
                      <span>
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </span>
                    </div>
                  </div>

                  <button
                    className="remove-file"
                    onClick={() => {
                      setFile(null);
                      document.getElementById("resume-upload").value = "";
                    }}
                  >
                    ×
                  </button>
                </div>
              )}

              {file && (
                <button
                  className="analyze-button"
                  onClick={analyzeResume}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner"></span>
                      Analyzing Resume...
                    </>
                  ) : (
                    <>
                      Analyze Resume
                      <span>→</span>
                    </>
                  )}
                </button>
              )}

              {error && (
                <div className="error-message">
                  <span>!</span>
                  {error}
                </div>
              )}
            </div>

            <div className="feature-row">
              <div>
                <strong>ATS Analysis</strong>
                <span>Resume structure & scoring</span>
              </div>

              <div>
                <strong>Skill Detection</strong>
                <span>Technical skills extraction</span>
              </div>

              <div>
                <strong>Actionable Insights</strong>
                <span>Personalized improvements</span>
              </div>
            </div>
          </section>
        </main>
      ) : (
        <main className="dashboard">
          <div className="dashboard-header">
            <div>
              <div className="badge">
                <span>✦</span>
                Resume Analysis Complete
              </div>

              <h1>Resume Analysis</h1>

              <p>
                Detailed insights extracted from{" "}
                <strong>{filename}</strong>
              </p>
            </div>

            <button
              className="new-analysis-button"
              onClick={resetAnalysis}
            >
              + New Analysis
            </button>
          </div>

          <section className="profile-card">
            <div className="profile-avatar">
              {analysis.name
                ? analysis.name.charAt(0).toUpperCase()
                : "R"}
            </div>

            <div className="profile-info">
              <h2>{analysis.name || "Candidate"}</h2>

              <div className="contact-info">
                {analysis.email && (
                  <span>✉ {analysis.email}</span>
                )}

                {analysis.phone && (
                  <span>☎ {analysis.phone}</span>
                )}
              </div>
            </div>

            <div className="resume-file">
              <span>📄</span>
              {filename}
            </div>
          </section>

          <section className="score-grid">
            <div className="score-card main-score">
              <div
                className="score-circle"
                style={{
                  "--score": `${analysis.ats_score || 0}%`,
                }}
              >
                <div className="score-inner">
                  <strong>{analysis.ats_score || 0}</strong>
                  <span>/ 100</span>
                </div>
              </div>

              <div className="score-content">
                <span className="card-label">
                  ATS SCORE
                </span>

                <h3>
                  {analysis.ats_score >= 80
                    ? "Excellent Resume"
                    : analysis.ats_score >= 60
                    ? "Good Resume"
                    : "Needs Improvement"}
                </h3>

                <p>
                  Your resume structure and content have been
                  evaluated for ATS compatibility.
                </p>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-icon">⚡</div>

              <span className="card-label">
                SKILLS DETECTED
              </span>

              <strong>
                {analysis.skills?.length || 0}
              </strong>

              <p>
                Technical skills identified
              </p>
            </div>

            <div className="metric-card">
              <div className="metric-icon">✓</div>

              <span className="card-label">
                SECTIONS FOUND
              </span>

              <strong>
                {analysis.sections?.length || 0}
              </strong>

              <p>
                Resume sections detected
              </p>
            </div>
          </section>

          <section className="dashboard-grid">
            <div className="dashboard-card skills-card">
              <div className="section-heading">
                <div className="section-icon">⌘</div>

                <div>
                  <h2>Technical Skills</h2>
                  <p>Skills detected in your resume</p>
                </div>
              </div>

              <div className="tags">
                {analysis.skills?.map((skill) => (
                  <span
                    className="skill-tag"
                    key={skill}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="dashboard-card sections-card">
              <div className="section-heading">
                <div className="section-icon">☷</div>

                <div>
                  <h2>Resume Sections</h2>
                  <p>Detected sections</p>
                </div>
              </div>

              <div className="section-list">
                {analysis.sections?.map((section) => (
                  <div
                    className="section-item"
                    key={section}
                  >
                    <span>✓</span>
                    {section}
                  </div>
                ))}
              </div>
            </div>

            <div className="dashboard-card strengths-card">
              <div className="section-heading">
                <div className="section-icon success">
                  ✓
                </div>

                <div>
                  <h2>Strengths</h2>
                  <p>What your resume does well</p>
                </div>
              </div>

              <div className="insight-list">
                {analysis.strengths?.length ? (
                  analysis.strengths.map((item, index) => (
                    <div
                      className="insight-item positive"
                      key={index}
                    >
                      <span>✓</span>
                      <p>{item}</p>
                    </div>
                  ))
                ) : (
                  <p className="empty-message">
                    No major strengths detected.
                  </p>
                )}
              </div>
            </div>

            <div className="dashboard-card improvements-card">
              <div className="section-heading">
                <div className="section-icon warning">
                  !
                </div>

                <div>
                  <h2>Areas to Improve</h2>
                  <p>Suggestions for your resume</p>
                </div>
              </div>

              <div className="insight-list">
                {analysis.improvements?.length ? (
                  analysis.improvements.map(
                    (item, index) => (
                      <div
                        className="insight-item warning-item"
                        key={index}
                      >
                        <span>!</span>
                        <p>{item}</p>
                      </div>
                    )
                  )
                ) : (
                  <div className="no-improvements">
                    <span>✓</span>
                    <p>
                      No major issues were detected in
                      your resume.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </section>

          <section className="recommendations-card">
            <div className="recommendations-header">
              <div className="recommendation-icon">
                ✦
              </div>

              <div>
                <h2>AI Recommendations</h2>
                <p>
                  Practical suggestions to strengthen your
                  resume
                </p>
              </div>
            </div>

            <div className="recommendation-list">
              {analysis.recommendations?.map(
                (recommendation, index) => (
                  <div
                    className="recommendation-item"
                    key={index}
                  >
                    <div className="recommendation-number">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <p>{recommendation}</p>
                  </div>
                )
              )}
            </div>
          </section>

          <div className="dashboard-footer">
            <p>
              ResumeAI analyzes resume structure, skills,
              and content patterns to provide ATS-style
              insights.
            </p>

            <button
              className="new-analysis-button"
              onClick={resetAnalysis}
            >
              Analyze Another Resume →
            </button>
          </div>
        </main>
      )}

      <footer className="footer">
        <span>ResumeAI</span>
        <span>AI-powered resume insights</span>
      </footer>
    </div>
  );
}

export default App;