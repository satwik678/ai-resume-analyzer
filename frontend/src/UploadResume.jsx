import { useRef, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Loader2,
  Upload,
  X,
} from "lucide-react";
import axios from "axios";
import "./App.css";

function UploadResume({ onBack, onAnalysisComplete }) {
  const inputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const selectFile = (selectedFile) => {
    setError("");

    if (!selectedFile) {
      return;
    }

    const extension = selectedFile.name
      .substring(selectedFile.name.lastIndexOf("."))
      .toLowerCase();

    if (![".pdf", ".docx"].includes(extension)) {
      setError("Only PDF and DOCX files are supported.");
      return;
    }

    setFile(selectedFile);
  };

  const handleFileChange = (event) => {
    selectFile(event.target.files[0]);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);

    selectFile(event.dataTransfer.files[0]);
  };

  const removeFile = () => {
    setFile(null);
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const analyzeResume = async () => {
    if (!file) {
      setError("Please select a resume first.");
      return;
    }

    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/resume/analyze",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      onAnalysisComplete(response.data);
    } catch (err) {
      console.error(err);

      if (err.response?.data?.detail) {
        setError(err.response.data.detail);
      } else {
        setError(
          "Unable to connect to the ResumeAI backend. Make sure the FastAPI server is running."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-page">
      <div className="upload-container">
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={17} />
          Back to home
        </button>

        <div className="upload-heading">
          <div className="upload-badge">
            <FileText size={17} />
          </div>

          <span className="eyebrow">RESUME ANALYSIS</span>

          <h1>Analyze your resume</h1>

          <p>
            Upload your resume and let ResumeAI identify your strengths,
            skills, gaps, and improvement opportunities.
          </p>
        </div>

        <div
          className={`upload-box ${dragging ? "dragging" : ""}`}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.docx"
            onChange={handleFileChange}
            hidden
          />

          {!file ? (
            <>
              <div className="upload-icon">
                <Upload size={28} />
              </div>

              <h3>Drop your resume here</h3>

              <p>
                or <span>browse files</span>
              </p>

              <small>PDF or DOCX · Maximum 10MB</small>
            </>
          ) : (
            <div className="selected-file" onClick={(event) => event.stopPropagation()}>
              <div className="selected-file-icon">
                <FileText size={24} />
              </div>

              <div className="selected-file-info">
                <strong>{file.name}</strong>

                <span>
                  {(file.size / (1024 * 1024)).toFixed(2)} MB
                </span>
              </div>

              <button
                className="remove-file"
                onClick={removeFile}
                aria-label="Remove file"
              >
                <X size={18} />
              </button>
            </div>
          )}
        </div>

        {error && (
          <div className="error-message">
            <X size={17} />
            {error}
          </div>
        )}

        <button
          className="analyze-button"
          onClick={analyzeResume}
          disabled={!file || loading}
        >
          {loading ? (
            <>
              <Loader2 className="spin" size={19} />
              Analyzing resume...
            </>
          ) : (
            <>
              Analyze Resume
              <CheckCircle2 size={19} />
            </>
          )}
        </button>

        <div className="privacy-note">
          <CheckCircle2 size={15} />
          Your resume is processed securely for analysis.
        </div>
      </div>
    </div>
  );
}

export default UploadResume;