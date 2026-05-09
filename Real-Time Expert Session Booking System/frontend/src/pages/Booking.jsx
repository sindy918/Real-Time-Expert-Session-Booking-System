import React, { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { User, Mail, Phone, FileText, CheckCircle, Loader2 } from 'lucide-react';

const Booking = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!state) {
    return <div className="glass-card" style={{ padding: '2rem' }}>Please select a slot from the expert profile first.</div>;
  }

  const { expertName, date, timeSlot } = state;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Simple Validation
    if (!formData.name || !formData.email || !formData.phone) {
      return setError('Please fill in all required fields.');
    }
    if (formData.phone.length < 10) {
      return setError('Please enter a valid 10-digit phone number.');
    }

    try {
      setLoading(true);
      await api.post('/bookings', {
        expertId: id,
        ...formData,
        date,
        timeSlot
      });
      setSuccess(true);
      setTimeout(() => navigate('/my-bookings', { state: { email: formData.email } }), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. The slot might have just been taken.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="glass-card" style={{ padding: '4rem', textAlign: 'center' }}>
        <CheckCircle size={64} color="#10b981" style={{ marginBottom: '1.5rem' }} />
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Booking Successful!</h2>
        <p style={{ color: '#94a3b8' }}>Your session with <strong>{expertName}</strong> is scheduled for {date} at {timeSlot}.</p>
        <p style={{ marginTop: '2rem', fontSize: '0.9rem' }}>Redirecting to your bookings...</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'left' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ marginBottom: '0.5rem' }}>Confirm Booking</h1>
        <div style={{ display: 'flex', gap: '1rem', color: '#3b82f6', fontWeight: '500' }}>
          <span>{expertName}</span>
          <span>•</span>
          <span>{date}</span>
          <span>•</span>
          <span>{timeSlot}</span>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '2.5rem' }}>
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <h2 style={{ margin: 0, color: '#fff' }}>Book Session with {expertName}</h2>
          <p style={{ color: '#3b82f6', marginTop: '0.5rem' }}>{date} at {timeSlot}</p>
        </div>

        {error && <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>{error}</div>}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: '#94a3b8', fontWeight: '500' }}>Full Name *</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#64748b' }} />
              <input 
                type="text" 
                placeholder="John Doe" 
                style={{ paddingLeft: '2.5rem', marginBottom: 0 }}
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: '#94a3b8', fontWeight: '500' }}>Email Address *</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#64748b' }} />
              <input 
                type="email" 
                placeholder="john@example.com" 
                style={{ paddingLeft: '2.5rem', marginBottom: 0 }}
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: '#94a3b8', fontWeight: '500' }}>Phone Number *</label>
          <div style={{ position: 'relative' }}>
            <Phone size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#64748b' }} />
            <input 
              type="tel" 
              placeholder="9876543210" 
              style={{ paddingLeft: '2.5rem', marginBottom: 0 }}
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              required
            />
          </div>
        </div>

        <div style={{ marginBottom: '2.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: '#94a3b8', fontWeight: '500' }}>Additional Notes</label>
          <div style={{ position: 'relative' }}>
            <FileText size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#64748b' }} />
            <textarea 
              placeholder="Any specific goals for this session?" 
              rows="3"
              style={{ paddingLeft: '2.5rem', marginBottom: 0, resize: 'none' }}
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
            />
          </div>
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }} disabled={loading}>
          {loading ? <Loader2 className="animate-spin" size={20} /> : `Confirm Booking with ${expertName}`}
        </button>
      </form>
    </div>
  );
};

export default Booking;
