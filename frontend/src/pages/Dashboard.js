import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/complaints").then(({ data }) => {
      setComplaints(data.complaints);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const total = complaints.length;
  const pending = complaints.filter((c) => c.status === "Pending").length;
  const resolved = complaints.filter((c) => c.status === "Resolved").length;
  const inProgress = complaints.filter((c) => c.status === "In Progress").length;
  const recent = complaints.slice(0, 5);

  const statusBadge = (s) => {
    const map = { Pending: "badge-pending", "In Progress": "badge-inprogress", Resolved: "badge-resolved", Rejected: "badge-rejected" };
    return <span className={`badge ${map[s] || ""}`}>{s}</span>;
  };

  if (loading) return <div className="spinner" style={{ marginTop: "5rem" }} />;

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>👋 Hello, {user?.name}</h1>
          <p>Welcome to the AI-powered Smart Complaint Management System</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: "3rem" }}>
        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <h3>{total}</h3>
            <p>Total Complaints</p>
          </div>
          <div className="stat-card warning">
            <h3>{pending}</h3>
            <p>Pending</p>
          </div>
          <div className="stat-card" style={{ borderLeftColor: "#3b82f6" }}>
            <h3>{inProgress}</h3>
            <p>In Progress</p>
          </div>
          <div className="stat-card success">
            <h3>{resolved}</h3>
            <p>Resolved</p>
          </div>
        </div>

        {/* Quick actions */}
        <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }}>
          <Link to="/submit" className="btn btn-primary">+ File New Complaint</Link>
          <Link to="/complaints" className="btn btn-secondary">View All Complaints</Link>
        </div>

        {/* Recent complaints */}
        <div className="card">
          <h2 style={{ marginBottom: "1.25rem", fontSize: "1.1rem" }}>Recent Complaints</h2>
          {recent.length === 0 ? (
            <div className="empty-state">
              <h3>No complaints yet</h3>
              <p>File your first complaint to get started</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>AI Priority</th>
                    <th>Date</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map((c) => (
                    <tr key={c._id}>
                      <td><strong>{c.title}</strong></td>
                      <td>{c.category}</td>
                      <td>{c.location}</td>
                      <td>{statusBadge(c.status)}</td>
                      <td>
                        {c.aiPriority ? (
                          <span className={`badge badge-${c.aiPriority.toLowerCase()}`}>{c.aiPriority}</span>
                        ) : (
                          <span style={{ color: "var(--muted)", fontSize: "0.8rem" }}>Not analyzed</span>
                        )}
                      </td>
                      <td style={{ color: "var(--muted)", fontSize: "0.8rem" }}>
                        {new Date(c.createdAt).toLocaleDateString()}
                      </td>
                      <td>
                        <Link to={`/complaints/${c._id}`} className="btn btn-sm btn-primary">
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
