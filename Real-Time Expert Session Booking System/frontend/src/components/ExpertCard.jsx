import React from 'react';
import { Star, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ExpertCard = ({ expert }) => {
  return (
    <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
      <img 
        src={expert.profileImage || `https://api.dicebear.com/7.x/avataaars/svg?seed=${expert.name}`} 
        alt={expert.name} 
        style={{ width: '80px', height: '80px', borderRadius: '50%', marginBottom: '1rem', border: '2px solid #3b82f6' }}
      />
      <div style={{ flex: 1 }}>
        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>{expert.name}</h3>
        <p style={{ color: '#94a3b8', margin: '0 0 1rem 0', fontSize: '0.9rem' }}>{expert.category}</p>
      </div>
      
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem' }}>
          <Clock size={14} color="#60a5fa" />
          <span>{expert.experience} Yrs</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem' }}>
          <Star size={14} color="#fbbf24" fill="#fbbf24" />
          <span>{expert.rating}</span>
        </div>
      </div>
      
      <Link to={`/expert/${expert._id}`} className="btn-primary" style={{ textAlign: 'center', textDecoration: 'none', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
        View Profile <ChevronRight size={16} />
      </Link>
    </div>
  );
};

export default ExpertCard;
