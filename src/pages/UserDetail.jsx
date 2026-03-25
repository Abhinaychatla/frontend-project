import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, User, Mail, Phone, MapPin, 
  Briefcase, Globe, Loader2, AlertCircle 
} from 'lucide-react';

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('User not found');
        return res.json();
      })
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(true);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="app-container" style={{ alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <div className="loading-container">
          <Loader2 className="spinner" size={64} style={{ color: 'var(--accent-color)' }} />
          <h2>Cooking up the user beans... just for you! ☕</h2>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="app-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} /> Back to Dashboard
        </button>
        <div className="glass-card" style={{ textAlign: 'center', color: 'var(--danger)', padding: '4rem' }}>
          <AlertCircle size={64} style={{ margin: '0 auto 1rem' }} />
          <h1>Yikes! 😬</h1>
          <p>We couldn't track down this user. Maybe they changed their identity to escape our awesome app?</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} /> Back to the squad (Dashboard)
      </button>

      <div className="glass-card">
        <div className="detail-header">
          <div className="avatar-placeholder">
            {user.name.charAt(0)}
          </div>
          <div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{user.name}</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>@{user.username}</p>
          </div>
        </div>

        <div className="info-grid">
          {/* Contact Info */}
          <div className="info-section">
            <h3>Contact Info</h3>
            <div className="info-item">
              <Mail className="info-icon" size={20} />
              <div className="info-content">
                <span className="info-label">Email</span>
                <span className="info-value"><a href={`mailto:${user.email}`}>{user.email}</a></span>
              </div>
            </div>
            <div className="info-item">
              <Phone className="info-icon" size={20} />
              <div className="info-content">
                <span className="info-label">Phone</span>
                <span className="info-value">{user.phone}</span>
              </div>
            </div>
            <div className="info-item">
              <Globe className="info-icon" size={20} />
              <div className="info-content">
                <span className="info-label">Website</span>
                <span className="info-value">
                  <a href={`http://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a>
                </span>
              </div>
            </div>
          </div>

          {/* Company Info */}
          <div className="info-section">
            <h3>Company Details</h3>
            <div className="info-item">
              <Briefcase className="info-icon" size={20} />
              <div className="info-content">
                <span className="info-label">Company Name</span>
                <span className="info-value">{user.company.name}</span>
              </div>
            </div>
            <div className="info-item" style={{ paddingLeft: '2.5rem' }}>
              <div className="info-content">
                <span className="info-label">Catchphrase</span>
                <span className="info-value" style={{ fontStyle: 'italic', color: 'var(--text-secondary)' }}>"{user.company.catchPhrase}"</span>
              </div>
            </div>
            <div className="info-item" style={{ paddingLeft: '2.5rem' }}>
              <div className="info-content">
                <span className="info-label">BS</span>
                <span className="info-value">{user.company.bs}</span>
              </div>
            </div>
          </div>

          {/* Location Info */}
          <div className="info-section">
            <h3>Secret Lair (Location)</h3>
            <div className="info-item">
              <MapPin className="info-icon" size={20} />
              <div className="info-content">
                <span className="info-label">Address</span>
                <span className="info-value">
                  {user.address.suite}, {user.address.street}<br/>
                  {user.address.city}, {user.address.zipcode}
                </span>
              </div>
            </div>
            <div className="info-item" style={{ paddingLeft: '2.5rem' }}>
               <div className="info-content">
                <span className="info-label">GPS Coordinates</span>
                <span className="info-value" style={{ fontFamily: 'monospace', color: 'var(--accent-color)' }}>
                  Lat: {user.address.geo.lat}, Lng: {user.address.geo.lng}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        <div style={{ marginTop: '3rem', textAlign: 'center', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
          Fun Fact: Did you know {user.name.split(' ')[0]} once coded a neural net while skydiving? Probably true. 😉
        </div>
      </div>
    </div>
  );
}
