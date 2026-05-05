import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "https://api.freeapi.app/api/v1/public/randomusers/user/random";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadUser = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(API_URL, { headers: { accept: "application/json" } });
      const data = await res.json();
      if (!res.ok || !data?.success || !data?.data) throw new Error(data?.message || "Failed to fetch user");
      setUser(data.data);
    } catch (e) {
      setError(e.message || "Fetch failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadUser(); }, []);

  return (
    <main className="app-main">
      <div className="app-container">
        <div className="header">
          <div className="header-content">
            <h1 className="title">Random User</h1>
            <p className="subtitle">Discover amazing random profiles</p>
          </div>
          <button 
            onClick={loadUser} 
            disabled={loading}
            className="btn-primary"
          >
            ✨ New User
          </button>
        </div>
        
        {loading && (
          <div className="status-card loading">
            <div className="spinner"></div>
            <p>Loading amazing profile...</p>
          </div>
        )}
        
        {error && (
          <div className="status-card error">
            <p>⚠️ {error}</p>
          </div>
        )}
        
        {user && (
          <section className="user-card">
            <div className="user-image-container">
              <img 
                src={user.picture?.large} 
                alt={user.name?.first} 
                className="user-image" 
              />
            </div>
            <div className="user-info">
              <div className="user-header">
                <div className="user-meta">
                  <span>🌍 {user.gender?.toUpperCase()} • {user.nat}</span>
                </div>
                <h2 className="user-name">{user.name?.title} {user.name?.first} {user.name?.last}</h2>
                <p className="user-email">📧 {user.email}</p>
              </div>
              <div className="info-grid">
                <Info label="👤 Username" value={user.login?.username} />
                <Info label="📱 Phone" value={user.phone} />
                <Info label="📞 Cell" value={user.cell} />
                <Info label="🎂 Age" value={user.dob?.age} />
                <Info label="🏙️ City" value={user.location?.city} />
                <Info label="🌐 Country" value={user.location?.country} />
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function Info({ label, value }) {
  return (
    <div className="info-item">
      <p className="info-label">{label}</p>
      <p className="info-value">{value || "-"}</p>
    </div>
  );
}
