import React from 'react';
    import { Link } from 'react-router-dom';
    import { Calendar, User, Search, BookOpen } from 'lucide-react';

    const Navbar = () => {
    return (
        <nav className="glass-card" style={{ padding: '1rem 2rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'white', fontWeight: 'bold', fontSize: '1.5rem' }}>
            <Calendar color="#3b82f6" />
            <span>ExpertBook</span>
        </Link>
        <div style={{ display: 'flex', gap: '2rem' }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Search size={18} /> Browse
            </Link>
            <Link to="/my-bookings" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookOpen size={18} /> My Bookings
            </Link>
        </div>
        </nav>
    );
    };

    export default Navbar;
    
