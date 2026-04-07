import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Trophy, Target, Star, RefreshCw, Edit3 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);

  // Mock dashboard data
  const data = {
    totalSolved: 397,
    easy: 245,
    medium: 128,
    hard: 24,
    cfRating: 1350,
    cfMaxRating: 1420,
    cfRank: 'Pupil',
    weakAreas: [
      'Weak in advanced problem solving (Low proportion of hard problems solved)',
      'Needs to improve competitive programming speed and foundational algorithms (CF Rating < 1400)'
    ],
    lastUpdated: new Date().toLocaleDateString()
  };

  useEffect(() => {
    // Simulate loading data API
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="container flex-col items-center justify-center" style={{ minHeight: '60vh', display: 'flex' }}>
        <RefreshCw size={40} color="var(--color-strong-cyan)" className="animate-spin" style={{ animation: 'spin 1.5s linear infinite' }} />
        <h3 style={{ marginTop: '1rem', color: 'var(--color-dark-teal)' }}>Ingesting Data...</h3>
        <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem 1rem 5rem' }}>
      <div className="flex justify-between items-center" style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem' }}>Overview</h1>
        <div className="flex gap-4">
          <Link to="/profile" className="btn btn-outline" style={{ padding: '0.6rem 1.2rem' }}>
            <Edit3 size={18} /> Manage Profile
          </Link>
          <button className="btn btn-primary" style={{ padding: '0.6rem 1.2rem' }}>
            <RefreshCw size={18} /> Sync Data
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
        
        {/* LEETCODE STATS */}
        <motion.div 
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ borderTop: '6px solid var(--color-strong-cyan)' }}
        >
          <div className="flex items-center gap-2" style={{ marginBottom: '1.5rem', color: 'var(--color-dark-teal)' }}>
            <Target size={24} color="var(--color-strong-cyan)" />
            <h2 style={{ fontSize: '1.4rem' }}>Leetcode Progress</h2>
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1.5rem', color: 'var(--color-dark-teal)' }}>
            {data.totalSolved} <span style={{ fontSize: '1rem', fontWeight: 600, color: '#4a7278' }}>Total Solved</span>
          </div>

          {[
            { label: 'Easy', count: data.easy, color: 'var(--color-strong-cyan)', pct: '80%' },
            { label: 'Medium', count: data.medium, color: 'var(--color-royal-gold)', pct: '50%' },
            { label: 'Hard', count: data.hard, color: 'var(--color-grapefruit-pink)', pct: '15%' }
          ].map((stat) => (
            <div key={stat.label} style={{ marginBottom: '1.2rem' }}>
              <div className="flex justify-between" style={{ fontSize: '0.95rem', marginBottom: '0.4rem', fontWeight: 600 }}>
                <span>{stat.label}</span>
                <span style={{ color: '#4a7278' }}>{stat.count}</span>
              </div>
              <div style={{ height: '10px', backgroundColor: '#e0ece0', borderRadius: '5px', overflow: 'hidden' }}>
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: stat.pct }}
                  transition={{ duration: 1, delay: 0.5 }}
                  style={{ height: '100%', backgroundColor: stat.color, borderRadius: '5px' }} 
                />
              </div>
            </div>
          ))}
        </motion.div>

        {/* CODEFORCES STATS */}
        <motion.div 
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ borderTop: '6px solid var(--color-royal-gold)' }}
        >
          <div className="flex items-center gap-2" style={{ marginBottom: '1.5rem', color: 'var(--color-dark-teal)' }}>
            <Trophy size={24} color="var(--color-royal-gold)" />
            <h2 style={{ fontSize: '1.4rem' }}>Codeforces Rating</h2>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div>
              <p style={{ color: '#4a7278', fontWeight: 600, marginBottom: '0.5rem' }}>Current Rating</p>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-dark-teal)' }}>{data.cfRating}</div>
              <span style={{ display: 'inline-block', padding: '0.3rem 0.8rem', backgroundColor: 'rgba(78, 205, 196, 0.1)', color: 'var(--color-strong-cyan)', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 700, marginTop: '0.5rem' }}>
                {data.cfRank}
              </span>
            </div>
            <div>
              <p style={{ color: '#4a7278', fontWeight: 600, marginBottom: '0.5rem' }}>Max Rating</p>
              <div className="flex items-center gap-2">
                <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-royal-gold)' }}>{data.cfMaxRating}</span>
                <Star size={20} color="var(--color-royal-gold)" fill="var(--color-royal-gold)" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* AI INSIGHTS */}
      <motion.div 
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        style={{ borderTop: '6px solid var(--color-grapefruit-pink)', backgroundColor: 'white' }}
      >
        <div className="flex items-center gap-2" style={{ marginBottom: '1.5rem' }}>
          <BrainCircuit size={28} color="var(--color-grapefruit-pink)" />
          <h2 style={{ fontSize: '1.5rem', color: 'var(--color-dark-teal)' }}>Gemini AI Insights</h2>
        </div>
        
        <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          <div style={{ padding: '1.5rem', backgroundColor: 'rgba(255, 107, 107, 0.05)', borderRadius: '12px', borderLeft: '4px solid var(--color-grapefruit-pink)' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--color-grapefruit-pink)' }}>Identified Weaknesses</h3>
            <ul style={{ paddingLeft: '1.5rem', color: '#4a7278', lineHeight: 1.7 }}>
              {data.weakAreas.map((area, idx) => (
                <li key={idx} style={{ marginBottom: '0.5rem' }}>{area}</li>
              ))}
            </ul>
          </div>
          
          <div style={{ padding: '1.5rem', backgroundColor: 'rgba(78, 205, 196, 0.05)', borderRadius: '12px', borderLeft: '4px solid var(--color-strong-cyan)' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--color-strong-cyan)' }}>Strategic Improvement Plan</h3>
            <p style={{ color: '#4a7278', lineHeight: 1.7 }}>
              <strong>Phase 1:</strong> Increase LeetCode Medium completions focusing on Dynamic Programming. Target 50 additional problems. <br/><br/>
              <strong>Phase 2:</strong> Solve Div. 2 C & D problems on Codeforces specifically under timed pressure to acclimate to higher-tier algorithmic stress.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
