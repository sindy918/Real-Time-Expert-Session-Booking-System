import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../api/axios';
import { Search, Loader2, Calendar, Clock, User, Tag } from 'lucide-react';

const MyBookings = () => {
  const { state } = useLocation();
  const [email, setEmail] = useState(state?.email || '');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (state?.email) {
      handleSearch(null, state.email);
    }
  }, []);

  const handleSearch = async (e, forcedEmail) => {
    if (e) e.preventDefault();
    const targetEmail = (forcedEmail || email).toLowerCase().trim();
    if (!targetEmail) return;

    try {
      setLoading(true);
      setSearched(true);
      const res = await api.get(`/bookings?email=${targetEmail}`);
      
      // SAFE CHECK: Ensure we always have an array
      const data = Array.isArray(res.data) ? res.data : res.data.bookings || [];
      setBookings(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed': return '#10b981';
      case 'Pending': return '#f59e0b';
      case 'Completed': return '#3b82f6';
      default: return '#94a3b8';
    }
  };

  return (
    <div style={{ textAlign: 'left' }}>
      <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>My Bookings</h1>
          <p style={{ color: '#94a3b8' }}>View and manage your upcoming expert sessions.</p>
        </div>
        <button onClick={() => window.location.href='/'} className="btn-primary" style={{ background: 'transparent', border: '1px solid #334155', boxShadow: 'none' }}>Back to Browse</button>
      </header>

      <form onSubmit={handleSearch} className="glass-card" style={{ padding: '1.5rem', marginBottom: '3rem' }}>
        <div className="input-group">
          <div style={{ position: 'relative' }}>
            <Search style={{ position: 'absolute', left: '12px', top: '12px', color: '#64748b' }} size={18} />
            <input 
              type="email" 
              placeholder="Enter your email to see bookings..." 
              style={{ paddingLeft: '2.5rem', marginBottom: 0 }}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-primary" style={{ height: '46px' }}>View Bookings</button>
        </div>
      </form>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}><Loader2 className="animate-spin" size={48} color="#3b82f6" /></div>
      ) : searched ? (
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {bookings.length > 0 ? (
            bookings.map(booking => (
              <div key={booking._id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                  <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '1rem', borderRadius: '12px' }}>
                    <Calendar color="#3b82f6" />
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 0.25rem 0' }}>{booking.expertId?.name || 'Deleted Expert'}</h3>
                    <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', color: '#94a3b8' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={14} /> {booking.date} at {booking.timeSlot}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Tag size={14} /> {booking.expertId?.category}</span>
                    </div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div className={`badge badge-${(booking.status || 'Pending').toLowerCase()}`}>
                    {booking.status || 'Pending'}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: '#94a3b8' }}>
              No bookings found for this email.
            </div>
          )}
        </div>
      ) : (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: '#94a3b8' }}>
          Enter your email above to see your booking history.
        </div>
      )}
    </div>
  );
};

export default MyBookings;
