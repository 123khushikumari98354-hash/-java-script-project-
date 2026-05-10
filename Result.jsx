import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Result() {
  const [data, setData] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    const res = JSON.parse(localStorage.getItem("result"));
    setData(res);
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div className="container">
      <h2>Analysis Result</h2>

      <p><b>Possible Condition:</b> {data.condition}</p>
      <p><b>Risk Level:</b> {data.risk}</p>
      <p><b>Suggestion:</b> {data.suggestion}</p>

      <button onClick={() => nav("/dashboard")}>
        View Dashboard
      </button>
    </div>
  );
}

export default Result;