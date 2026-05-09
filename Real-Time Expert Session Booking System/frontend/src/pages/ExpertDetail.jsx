import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import socket from '../socket';
import { Loader2, Star, Clock, Calendar as CalIcon, MapPin, CheckCircle, ChevronLeft } from 'lucide-react';
import { format, addDays, startOfToday } from 'date-fns';

const ExpertDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [expert, setExpert] = useState(null);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(format(startOfToday(), 'yyyy-MM-dd'));
  const [selectedTime, setSelectedTime] = useState("");

  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
  ];

  const dates = [0, 1, 2, 3, 4].map(day => format(addDays(startOfToday(), day), 'yyyy-MM-dd'));

  useEffect(() => {
    fetchDetails();

    // Listen for real-time booking updates
    socket.on('slotBooked', (data) => {
      if (data.expertId === id) {
        setBookedSlots(prev => [...prev, { date: data.date, timeSlot: data.timeSlot }]);
      }
    });

    return () => socket.off('slotBooked');
  }, [id]);

  const fetchDetails = async () => {
    try {
      const res = await api.get(`/experts/${id}`);
      setExpert(res.data.expert);
      setBookedSlots(res.data.bookedSlots);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const isSlotBooked = (date, slot) => {
    return bookedSlots.some(b => b.date === date && b.timeSlot === slot);
  };

  const handleBookSession = () => {
    if (!selectedDate || !selectedTime) {
      alert("Please select date and time slot");
      return;
    }

    navigate(`/booking/${id}`, { 
      state: { 
        expertName: expert.name, 
        date: selectedDate, 
        timeSlot: selectedTime 
      } 
    });
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '10rem 2rem' }}>
        <Loader2 className="animate-spin" size={64} color="#3b82f6" />
        <p style={{ marginTop: '1.5rem', color: '#94a3b8', fontSize: '1.2rem' }}>Loading expert profile...</p>
      </div>
    );
  }

  if (!expert) {
    return (
      <div style={{ textAlign: 'center', padding: '10rem 2rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Expert Not Found</h2>
        <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>We couldn't find the professional you're looking for.</p>
        <button className="btn-primary" onClick={() => navigate('/')}>Back to Expert List</button>
      </div>
    );
  }

  return (
    <div style={{ textAlign: 'left', maxWidth: '1000px', margin: '0 auto' }}>
      <button 
        onClick={() => navigate(-1)} 
        style={{ background: 'transparent', border: 'none', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', marginBottom: '1.5rem', padding: 0 }}
      >
        <ChevronLeft size={20} /> Back to Experts
      </button>

      <div className="glass-card" style={{ padding: '2rem', display: 'flex', gap: '3rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <img 
          src={expert.profileImage || `https://api.dicebear.com/7.x/avataaars/svg?seed=${expert.name}`} 
          alt={expert.name} 
          style={{ width: '200px', height: '200px', borderRadius: '16px', objectFit: 'cover', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h1 style={{ margin: '0 0 0.5rem 0' }}>{expert.name}</h1>
              <p style={{ color: '#3b82f6', fontWeight: '600', fontSize: '1.1rem', margin: '0 0 1rem 0' }}>{expert.category}</p>
            </div>
            <div style={{ background: 'rgba(251, 191, 36, 0.1)', padding: '0.5rem 1rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Star size={20} color="#fbbf24" fill="#fbbf24" />
              <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{expert.rating}</span>
            </div>
          </div>

          <p style={{ color: '#94a3b8', lineHeight: '1.6', marginBottom: '1.5rem' }}>{expert.description}</p>

          <div style={{ display: 'flex', gap: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#94a3b8' }}>
              <Clock size={18} /> <span>{expert.experience} Years Experience</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#94a3b8' }}>
              <CheckCircle size={18} color="#10b981" /> <span>Verified Expert</span>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '2rem' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <CalIcon size={24} color="#3b82f6" /> Select a Session Slot
        </h2>

        {/* Date Selector */}
        <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem', marginBottom: '2rem' }}>
          {dates.map(date => (
            <button
              key={date}
              className={`slot-btn ${selectedDate === date ? 'active' : ''}`}
              onClick={() => { setSelectedDate(date); setSelectedTime(""); }}
              style={{ minWidth: '140px', padding: '1rem' }}
            >
              <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>{format(new Date(date), 'EEE')}</div>
              <div style={{ fontWeight: '600' }}>{format(new Date(date), 'MMM dd')}</div>
            </button>
          ))}
        </div>

        {/* Time Grid */}
        <div>
          <h4 style={{ color: '#94a3b8', marginBottom: '1rem', fontWeight: '500' }}>Available Time Slots</h4>
          <div className="slot-grid">
            {timeSlots.map(slot => {
              const isBooked = isSlotBooked(selectedDate, slot);
              return (
                <button
                  key={slot}
                  type="button"
                  disabled={isBooked}
                  className={`slot-btn ${isBooked ? 'booked' : ''} ${selectedTime === slot ? 'active' : ''}`}
                  onClick={() => setSelectedTime(slot)}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem' }}>
          <button 
            className={`btn-primary ${!selectedTime ? 'disabled' : ''}`} 
            disabled={!selectedTime}
            onClick={handleBookSession}
            style={{ minWidth: '240px', fontSize: '1.1rem' }}
          >
            {selectedTime ? `Book for ${selectedTime}` : 'Select a Time Slot'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExpertDetail;
