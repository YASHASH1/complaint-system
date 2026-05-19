import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";
import toast from "react-hot-toast";

const STATUSES = ["Pending", "In Progress", "Resolved", "Rejected"];

const statusBadge = (s) => {
  const map = { Pending: "badge-pending", "In Progress": "badge-inprogress", Resolved: "badge-resolved", Rejected: "badge-rejected" };
  return <span className={`badge ${map[s] || ""}`}>{s}</span>;
};

const priorityBadge = (p) => {
  if (!p) return null;
  return <span className={`badge badge-${p.toLowerCase()}`}>{p}</span>;
};

const ComplaintDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");
  const [updating, setUpdating] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const fetchComplaint = async () => {
    try {
      const { data } = await api.get(`/complaints/${id}`);
      setComplaint(data.complaint);
      setStatus(data.complaint.status);
    } catch {
      toast.error("Complaint not found");
      navigate("/complaints");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchComplaint(); }, [id]);

  const handleStatusUpdate = async () => {
    setUpdating(true);
    try {
      await api.put(`/complaints/${id}`, { status });
      toast.success("Status updated");
      fetchComplaint();
    } catch {
      toast.error("Update failed");
    } finally {
      setUpdating(false);
    }
  };

  const handleAIAnalyze = async () => {
    setAnalyzing(true);
    try {
      await api.post("/ai/analyze", { complaintId: id });
      toast.success("AI analysis complete!");
      fetchComplaint();
    } catch (err) {
      toast.error(err.response?.data?.message || "AI analysis failed");
    } finally {
      setAnalyzing(false);
    }
  };

  if (loading) return <div className="spinner" style={{ marginTop: "5rem" }} />;
  if (!complaint) return null;

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>🔍 Complaint Details</h1>
          <p>View and manage individual complaint information</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: "3rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "1.5rem", alignItems: "start" }}>

          {/* Main info */}
          <div>
            <div className="card" style={{ marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
                <div>
                  <h2 style={{ fontSize: "1.35rem", marginBottom: "0.4rem" }}>{complaint.title}</h2>
                  <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                    {statusBadge(complaint.status)}
                    <span style={{ color: "var(--muted)", fontSize: "0.8rem" }}>
                      Filed on {new Date(complaint.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.25rem" }}>
                {[
                  ["Complainant", complaint.name],
                  ["Email", complaint.email],
                  ["Category", complaint.category],
                  ["Location", complaint.location],
                ].map(([label, val]) => (
                  <div key={label}>
                    <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "0.2rem" }}>{label}</p>
                    <p style={{ fontWeight: 500 }}>{val}</p>
                  </div>
                ))}
              </div>

              <div>
                <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "0.5rem" }}>Description</p>
                <p style={{ lineHeight: "1.7", color: "var(--text)" }}>{complaint.description}</p>
              </div>
            </div>

            {/* AI Analysis Results */}
            {complaint.aiPriority && (
              <div className="ai-result">
                <h3>🤖 AI Analysis Results</h3>
                <div className="ai-grid">
                  <div className="ai-item">
                    <label>Priority</label>
                    {priorityBadge(complaint.aiPriority)}
                  </div>
                  <div className="ai-item">
                    <label>Recommended Department</label>
                    <p>{complaint.aiDepartment}</p>
                  </div>
                  <div className="ai-item" style={{ gridColumn: "1 / -1" }}>
                    <label>AI Summary</label>
                    <p>{complaint.aiSummary}</p>
                  </div>
                </div>
                <div>
                  <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "0.4rem" }}>
                    Auto-generated Response to Citizen
                  </p>
                  <div className="ai-response-box">{complaint.aiResponse}</div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            {/* Status Update */}
            <div className="card" style={{ marginBottom: "1rem" }}>
              <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "1rem" }}>Update Status</h3>
              <div className="form-group">
                <label>Current Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <button
                className="btn btn-primary"
                style={{ width: "100%", justifyContent: "center" }}
                onClick={handleStatusUpdate}
                disabled={updating}
              >
                {updating ? "Updating..." : "Update Status"}
              </button>
            </div>

            {/* AI Analyze */}
            <div className="card">
              <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.5rem" }}>🤖 AI Analysis</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginBottom: "1rem" }}>
                {complaint.aiPriority
                  ? "Analysis complete. Click to re-analyze."
                  : "Run AI to detect priority, department, and generate a response."}
              </p>
              <button
                className="btn btn-success"
                style={{ width: "100%", justifyContent: "center" }}
                onClick={handleAIAnalyze}
                disabled={analyzing}
              >
                {analyzing ? "Analyzing..." : complaint.aiPriority ? "Re-analyze" : "Run AI Analysis"}
              </button>
            </div>

            <div style={{ marginTop: "1rem" }}>
              <button className="btn" style={{ background: "var(--border)", width: "100%", justifyContent: "center" }}
                onClick={() => navigate("/complaints")}>
                ← Back to List
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ComplaintDetail;
