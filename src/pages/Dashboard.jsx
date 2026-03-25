import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Loader2, ArrowUpDown } from 'lucide-react';

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch users:', err);
        setLoading(false);
      });
  }, []);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const filteredUsers = users.filter((user) => {
    const term = searchQuery.toLowerCase();
    return (
      user.name.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term)
    );
  });

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (!sortConfig.key) return 0;

    let aValue = a[sortConfig.key];
    let bValue = b[sortConfig.key];

    if (sortConfig.key === 'company') {
      aValue = a.company.name;
      bValue = b.company.name;
    }

    if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  return (
    <div className="app-container">
      <div className="header glass-card" style={{ padding: '1.5rem 2rem', marginBottom: '1rem' }}>
        <h1 className="title">
          User Directory Dashboard
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Welcome back to your premium overview, my friend! Let's get managing. 😄</p>
      </div>

      <div className="glass-card">
        <div className="controls-bar">
          <div className="input-wrapper">
            <Search className="input-icon" size={20} />
            <input
              type="text"
              placeholder="Search by name or email..."
              className="modern-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="sort-controls">
            <button className="sort-btn" onClick={() => handleSort('name')}>
              Sort by Name
              <ArrowUpDown size={16} />
            </button>
            <button className="sort-btn" onClick={() => handleSort('company')}>
              Sort by Company
              <ArrowUpDown size={16} />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading-container">
            <Loader2 className="spinner" size={48} />
            <p>Gathering the directory...</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="modern-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Company</th>
                </tr>
              </thead>
              <tbody>
                {sortedUsers.length > 0 ? (
                  sortedUsers.map((user) => (
                    <tr key={user.id} onClick={() => navigate(`/user/${user.id}`)}>
                      <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.phone}</td>
                      <td>{user.company.name}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="empty-state">
                      No users found. Are they playing hide and seek? 🕵️‍♂️
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
