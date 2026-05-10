import { useEffect, useState } from "react";

function Dashboard() {
  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("history")) || [];
    setHistory(data);
  }, []);

  // Delete single entry
  const deleteItem = (index) => {
    const updated = [...history];
    updated.splice(index, 1);
    setHistory(updated);
    localStorage.setItem("history", JSON.stringify(updated));
  };

  // Clear all history
  const clearAll = () => {
    if (window.confirm("Clear all history?")) {
      localStorage.removeItem("history");
      setHistory([]);
    }
  };

  // Filter based on search
  const filtered = history.filter((item) =>
    item.symptom.toLowerCase().includes(search.toLowerCase())
  );

  // Risk color
  const getColor = (risk) => {
    if (risk === "Low") return "green";
    if (risk === "Medium") return "orange";
    if (risk === "High") return "red";
    if (risk === "Critical") return "darkred";
    return "black";
  };

  return (
    <div className="container">
      <h2>📊 History Dashboard</h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search symptoms..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Buttons */}
      <div style={{ margin: "10px 0" }}>
        <button onClick={clearAll}>🗑 Clear All</button>
      </div>

      {/* No Data */}
      {filtered.length === 0 && <p>No records found</p>}

      {/* Cards */}
      {filtered.map((item, index) => (
        <div key={index} className="card">
          <p><b>🩺 Symptom:</b> {item.symptom}</p>
          <p><b>📌 Condition:</b> {item.condition}</p>

          <p>
            <b>⚠ Risk:</b>{" "}
            <span style={{ color: getColor(item.risk), fontWeight: "bold" }}>
              {item.risk}
            </span>
          </p>

          {item.suggestion && (
            <p><b>💡 Suggestion:</b> {item.suggestion}</p>
          )}

          {item.date && (
            <p><b>📅 Date:</b> {item.date}</p>
          )}

          {/* Delete Button */}
          <button onClick={() => deleteItem(index)}>❌ Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;