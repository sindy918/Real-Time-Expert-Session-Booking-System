import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import ExpertCard from '../components/ExpertCard';
import { Search, Filter, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';

const ExpertList = () => {
  const [experts, setExperts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const categories = ["Career Mentor", "Fitness Coach", "Coding Expert", "Doctor"];

  useEffect(() => {
    fetchExperts();
  }, [page, category]);

  const fetchExperts = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/experts?page=${page}&category=${category}&search=${search}`);
      setExperts(res.data.experts);
      setTotalPages(res.data.totalPages);
      setError(null);
    } catch (err) {
      setError("Failed to load experts. Please check if backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchExperts();
  };

  return (
    <div style={{ textAlign: 'left' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Find Your Expert
        </h1>
        <p style={{ color: '#94a3b8' }}>Book a real-time session with top-tier professionals.</p>
      </header>

      {/* Filters */}
      <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <form onSubmit={handleSearch} className="input-group" style={{ flex: 1, minWidth: '300px' }}>
          <div style={{ position: 'relative' }}>
            <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} size={18} />
            <input 
              type="text" 
              placeholder="Search by name..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: '2.5rem', marginBottom: 0 }}
            />
          </div>
          <button type="submit" className="btn-primary" style={{ height: '46px' }}>Search</button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: '250px' }}>
          <Filter size={18} color="#64748b" />
          <select 
            value={category} 
            onChange={(e) => { setCategory(e.target.value); setPage(1); }}
            style={{ marginBottom: 0, flex: 1 }}
          >
            <option value="">All Categories</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
          <Loader2 className="animate-spin" size={48} color="#3b82f6" />
        </div>
      ) : error ? (
        <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', color: '#ef4444' }}>
          {error}
        </div>
      ) : (
        <>
          <div className="expert-grid">
            {experts.length > 0 ? (
              experts.map(expert => (
                <ExpertCard key={expert._id} expert={expert} />
              ))
            ) : (
              <p style={{ gridColumn: '1/-1', textAlign: 'center', color: '#94a3b8' }}>No experts found.</p>
            )}
          </div>

          {/* Pagination */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '3rem' }}>
            <button 
              className="slot-btn" 
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}
            >
              <ChevronLeft size={18} /> Previous
            </button>
            <span style={{ fontWeight: '500' }}>Page {page} of {totalPages}</span>
            <button 
              className="slot-btn" 
              disabled={page === totalPages}
              onClick={() => setPage(p => p + 1)}
              style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}
            >
              Next <ChevronRight size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ExpertList;
