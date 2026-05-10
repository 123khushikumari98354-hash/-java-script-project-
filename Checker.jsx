import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Checker() {
  const [symptom, setSymptom] = useState("");
  const nav = useNavigate();

  // Symptom database (easy to expand later)
  const conditionsDB = [
    {
      keywords: ["fever", "headache", "cold"],
      condition: "Viral Infection",
      risk: "Medium",
      suggestion: "Take rest, drink fluids, and monitor temperature"
    },
    {
      keywords: ["anhidrosis", "no sweat"],
      condition: "Anhidrosis (Inability to sweat)",
      risk: "High",
      suggestion: "Avoid heat and monitor body temperature closely"
    },
    {
      keywords: ["cipa", "no pain", "no temperature"],
      condition: "CIPA Disorder",
      risk: "High",
      suggestion: "Seek immediate medical attention"
    },
    {
      keywords: ["chest pain", "breathing issue"],
      condition: "Possible Heart Issue",
      risk: "Critical",
      suggestion: "Call emergency services immediately"
    }
  ];

  const analyze = () => {
    if (!symptom.trim()) {
      alert("Please enter symptoms");
      return;
    }

    const input = symptom.toLowerCase();

    let matched = null;

    // Find matching condition
    for (let item of conditionsDB) {
      for (let key of item.keywords) {
        if (input.includes(key)) {
          matched = item;
          break;
        }
      }
      if (matched) break;
    }

    // Default result
    const result = matched || {
      condition: "General Weakness",
      risk: "Low",
      suggestion: "Take rest, eat healthy food, and stay hydrated"
    };

    // Add timestamp (new feature ⭐)
    const entry = {
      symptom,
      ...result,
      date: new Date().toLocaleString()
    };

    // Save history
    const history = JSON.parse(localStorage.getItem("history")) || [];
    history.push(entry);
    localStorage.setItem("history", JSON.stringify(history));

    // Save current result
    localStorage.setItem("result", JSON.stringify(entry));

    nav("/result");
  };

  return (
    <div className="container">
      <h2>🩺 Symptom Checker</h2>

      <input
        type="text"
        placeholder="e.g fever, headache, chest pain"
        value={symptom}
        onChange={(e) => setSymptom(e.target.value)}
      />

      <button onClick={analyze}>Analyze</button>
    </div>
  );
}

export default Checker;