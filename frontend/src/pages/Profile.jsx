import React from 'react';
import { motion } from 'framer-motion';
import { User, Settings, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile = () => {
  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', paddingTop: '4rem' }}>
      <motion.div 
        className="card"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{ width: '100%', maxWidth: '600px' }}
      >
        <div className="flex items-center gap-4" style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid #e0ece0' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--color-strong-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <User size={40} color="white" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.8rem', color: 'var(--color-dark-teal)', marginBottom: '0.2rem' }}>Alex Dev</h2>
            <p style={{ color: '#4a7278' }}>Joined March 2026</p>
          </div>
        </div>

        <div style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--color-dark-teal)' }}>Connected Accounts</h3>
          
          <div className="flex justify-between items-center" style={{ padding: '1.2rem', backgroundColor: 'var(--color-mint-cream)', borderRadius: '12px', marginBottom: '1rem' }}>
            <div>
              <p style={{ fontSize: '0.85rem', color: '#4a7278', fontWeight: 600, marginBottom: '0.2rem' }}>LeetCode Handle</p>
              <p style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-dark-teal)' }}>alex_codes_lc</p>
            </div>
            <a href="#" style={{ color: 'var(--color-strong-cyan)' }}><ExternalLink size={20}/></a>
          </div>

          <div className="flex justify-between items-center" style={{ padding: '1.2rem', backgroundColor: 'var(--color-mint-cream)', borderRadius: '12px' }}>
            <div>
              <p style={{ fontSize: '0.85rem', color: '#4a7278', fontWeight: 600, marginBottom: '0.2rem' }}>Codeforces Handle</p>
              <p style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-dark-teal)' }}>alex_algorithm</p>
            </div>
            <a href="#" style={{ color: 'var(--color-strong-cyan)' }}><ExternalLink size={20}/></a>
          </div>
        </div>

        <div className="flex gap-4">
          <Link to="/profile/update" className="btn btn-primary w-full text-center">
            <Settings size={18} /> Update Profile
          </Link>
          <button className="btn btn-outline" style={{ border: '2px solid var(--color-grapefruit-pink)', color: 'var(--color-grapefruit-pink)' }}>
            Logout
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
