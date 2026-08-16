import React, { useEffect, useState } from "react";
import api from "../api/client";

export default function PipelineDashboard() {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    api.get("/leads/stats/pipeline").then((res) => setStats(res.data));
  }, []);

  const totalValue = stats.reduce((sum, s) => sum + s.totalValue, 0);

  return (
    <div className="panel">
      <h2>Deal Pipeline Overview</h2>
      <div className="stats-grid">
        {stats.map((s) => (
          <div key={s._id} className="stat-card">
            <div className="stat-stage">{s._id}</div>
            <div className="stat-count">{s.count} deal{s.count !== 1 ? "s" : ""}</div>
            <div className="stat-value">${s.totalValue.toLocaleString()}</div>
          </div>
        ))}
      </div>
      <p className="total-value">Total Pipeline Value: <strong>${totalValue.toLocaleString()}</strong></p>
    </div>
  );
}
