import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import toast from "react-hot-toast";

const CATEGORIES = ["", "Water Supply", "Electricity", "Garbage", "Roads", "Sanitation", "Public Safety", "Other"];
const STATUSES = ["", "Pending", "In Progress", "Resolved", "Rejected"];

const statusBadge = (s) => {
  const map = { Pending: "badge-pending", "In Progress": "badge-inprogress", Resolved: "badge-resolved", Rejected: "badge-rejected" };
  return <span className={`badge ${map[s] || ""}`}>{s}</span>;
};

const ComplaintList = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const params = {};
      if (category) params.category = category;
      if (status) params.status = status;
      const { data } = await api.get("/complaints", { params });
      setComplaints(data.complaints);
    } catch {
      toast.error("Failed to load complaints");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchComplaints(); }, [category, status]);

  const handleLocationSearch = async () => {
    if (!search.trim()) return fetchComplaints();
    setLoading(true);
    try {
      const { data } = await api.get(`/complaints/search?location=${search}`);
      setComplaints(data.complaints);
    } catch {
      toast.error("Search failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this complaint?")) return;
    try {
      await api.delete(`/complaints/${id}`);
      toast.success("Complaint deleted");
      fetchComplaints();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>📋 All Complaints</h1>
          <p>View, filter, and manage all registered complaints</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: "3rem" }}>
        {/* Filter bar */}
        <div className="filter-bar">
          <input
            type="text"
            placeholder="Search by location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLocationSearch()}
          />
          <button className="btn btn-primary btn-sm" onClick={handleLocationSearch}>Search</button>

          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All Categories</option>
            {CATEGORIES.filter(Boolean).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All Statuses</option>
            {STATUSES.filter(Boolean).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <button className="btn btn-sm" style={{ background: "var(--border)" }}
            onClick={() => { setSearch(""); setCategory(""); setStatus(""); fetchComplaints(); }}>
            Clear
          </button>
        </div>

        <div className="card">
          {loading ? (
            <div className="spinner" />
          ) : complaints.length === 0 ? (
            <div className="empty-state">
              <h3>No complaints found</h3>
              <p>Try adjusting your filters or <Link to="/submit">file a new complaint</Link></p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>AI Priority</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {complaints.map((c, i) => (
                    <tr key={c._id}>
                      <td style={{ color: "var(--muted)" }}>{i + 1}</td>
                      <td><strong>{c.title}</strong></td>
                      <td>{c.name}</td>
                      <td>{c.category}</td>
                      <td>{c.location}</td>
                      <td>{statusBadge(c.status)}</td>
                      <td>
                        {c.aiPriority ? (
                          <span className={`badge badge-${c.aiPriority.toLowerCase()}`}>{c.aiPriority}</span>
                        ) : "—"}
                      </td>
                      <td style={{ color: "var(--muted)", fontSize: "0.8rem" }}>
                        {new Date(c.createdAt).toLocaleDateString()}
                      </td>
                      <td style={{ display: "flex", gap: "0.4rem" }}>
                        <Link to={`/complaints/${c._id}`} className="btn btn-sm btn-primary">View</Link>
                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(c._id)}>Del</button>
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

export default ComplaintList;
