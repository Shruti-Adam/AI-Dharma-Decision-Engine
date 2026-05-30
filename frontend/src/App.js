import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Meditation from "./Meditation";
import "./App.css";

function App() {
  const [question, setQuestion] = useState("");
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [meditationMode, setMeditationMode] = useState(false);

  const ask = async () => {
    if (!question.trim()) {
      alert("Please enter your question");
      return;
    }
    
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/ask/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });

      const result = await res.json();
      setData(result);

    } catch (err) {
      alert("Server not responding. Please make sure backend is running.");
    }

    setLoading(false);
  };

  if (meditationMode) {
    return (
      <Meditation
        audio={data.audio_url}
        exit={() => setMeditationMode(false)}
      />
    );
  }

  return (
    <div className="app-wrapper">
      <div className="container py-5">
        
        {/* Header Section */}
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold gradient-text mb-3">
            AI Dharma Decision Engine
          </h1>
          <p className="lead text-muted">
            Structured guidance using Bhagavad Gita principles
          </p>
          <div className="divider mx-auto"></div>
        </div>

        {/* Question Input Card */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8">
            <div className="card border-0 shadow-lg rounded-4">
              <div className="card-body p-4">
                <label className="form-label fw-semibold mb-2">
                  What is your confusion?
                </label>
                <textarea
                  className="form-control form-control-lg rounded-3"
                  rows="3"
                  placeholder="Example: I have confusion on both parents and wife..."
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  style={{ resize: "none" }}
                />
                <button
                  className="btn btn-primary btn-lg w-100 mt-4 rounded-3"
                  onClick={ask}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Processing...
                    </>
                  ) : (
                    "Get Guidance"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section */}
        {data.reflection && (
          <div className="row justify-content-center">
            <div className="col-lg-10">
              
              {/* Reflection Card */}
              <div className="card border-0 shadow-sm rounded-4 mb-4 result-card">
                <div className="card-body p-4">
                  <div className="section-icon reflection-icon mb-3"></div>
                  <h3 className="h5 fw-bold text-uppercase text-primary mb-3">Reflection</h3>
                  <p className="text-secondary mb-0">{data.reflection}</p>
                </div>
              </div>

              {/* Deep Explanation Card */}
              <div className="card border-0 shadow-sm rounded-4 mb-4 result-card">
                <div className="card-body p-4">
                  <div className="section-icon explanation-icon mb-3"></div>
                  <h3 className="h5 fw-bold text-uppercase text-primary mb-3">Deep Explanation</h3>
                  <p className="text-secondary mb-0">{data.explanation}</p>
                </div>
              </div>

              {/* Verse Card - Special Highlight */}
              <div className="card border-0 shadow-sm rounded-4 mb-4 verse-card">
                <div className="card-body p-4">
                  <div className="section-icon verse-icon mb-3"></div>
                  <h3 className="h5 fw-bold text-uppercase text-warning mb-3">Bhagavad Gita Verse</h3>
                  <p className="verse-text fst-italic fs-5 mb-3">"{data.shloka}"</p>
                  <h4 className="h6 fw-bold text-muted mb-2">Meaning</h4>
                  <p className="text-secondary mb-0">{data.meaning}</p>
                </div>
              </div>

              {/* Real-Life Example Card */}
              <div className="card border-0 shadow-sm rounded-4 mb-4 result-card">
                <div className="card-body p-4">
                  <div className="section-icon example-icon mb-3"></div>
                  <h3 className="h5 fw-bold text-uppercase text-primary mb-3">Real-Life Example</h3>
                  <p className="text-secondary mb-0">{data.example}</p>
                </div>
              </div>

              {/* Decision Analysis Card */}
              <div className="card border-0 shadow-sm rounded-4 mb-4 result-card">
                <div className="card-body p-4">
                  <div className="section-icon analysis-icon mb-3"></div>
                  <h3 className="h5 fw-bold text-uppercase text-primary mb-3">Decision Analysis</h3>
                  <p className="text-secondary mb-0">{data.decision_analysis}</p>
                </div>
              </div>

              {/* Final Decision Card */}
              <div className="card border-0 shadow-sm rounded-4 mb-4 final-card">
                <div className="card-body p-4">
                  <div className="section-icon final-icon mb-3"></div>
                  <h3 className="h5 fw-bold text-uppercase text-success mb-3">Final Decision</h3>
                  <p className="final-decision-text fs-5 mb-0">{data.final_decision}</p>
                </div>
              </div>

              {/* Audio & Meditation Card */}
              <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body p-4">
                  <h3 className="h5 fw-bold text-uppercase text-primary mb-3">Krishna Guidance Audio</h3>
                  <audio controls className="w-100 mb-4" src={data.audio_url}>
                    Your browser does not support the audio element.
                  </audio>
                  <button
                    className="btn btn-dark btn-lg w-100 rounded-3"
                    onClick={() => setMeditationMode(true)}
                  >
                    Enter Meditation Mode
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;