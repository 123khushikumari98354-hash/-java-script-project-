import { useNavigate } from "react-router-dom";

function Home() {
  const nav = useNavigate();

  return (
    <div className="container">
      {/* Hero Section */}
      <h1 className="title">🩺 Health Insight AI</h1>
      <p className="subtitle">
        Smart symptom analysis powered by AI. Get quick health insights in seconds.
      </p>

      {/* CTA Buttons */}
      <div className="btn-group">
        <button onClick={() => nav("/check")}>
          🚀 Start Analysis
        </button>

        <button onClick={() => nav("/dashboard")} className="secondary-btn">
          📊 View Dashboard
        </button>
      </div>

      {/* Features Section */}
      <div className="features">
        <div className="feature-card">
          <h3>⚡ Instant Analysis</h3>
          <p>Enter symptoms and get quick insights instantly.</p>
        </div>

        <div className="feature-card">
          <h3>📊 History Tracking</h3>
          <p>Track all your past health records easily.</p>
        </div>

        <div className="feature-card">
          <h3>🧠 Smart Suggestions</h3>
          <p>Get helpful suggestions based on your condition.</p>
        </div>
      </div>

      {/* Extra Highlight Section */}
      <div className="highlight">
        <p>
          ⚠ This tool is for educational purposes only. Always consult a doctor for serious conditions.
        </p>
      </div>
    </div>
  );
}

export default Home;