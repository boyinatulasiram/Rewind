import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Signup = () => {
  const [formData, setFormData] = useState({
    cfHandle: '',
    lcHandle: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await register(formData.cfHandle, formData.lcHandle, formData.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create account. Check your handles.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 80px)', padding: '2rem' }}>
      <motion.div 
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ width: '100%', maxWidth: '500px', padding: '3rem' }}
      >
        <div className="text-center" style={{ marginBottom: '2rem' }}>
          <Activity color="var(--color-strong-cyan)" size={40} style={{ margin: '0 auto 1rem' }} />
          <h2 style={{ fontSize: '2rem' }}>Create Account</h2>
          <p style={{ color: '#4a7278' }}>Ingest your competitive programming DNA.</p>
        </div>

        {error && (
          <div style={{ padding: '1rem', backgroundColor: 'rgba(255, 107, 107, 0.1)', color: 'var(--color-grapefruit-pink)', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'center', fontWeight: '500' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSignup}>
          <div className="input-group">
            <label htmlFor="cfHandle">Codeforces Handle</label>
            <input 
              type="text" 
              id="cfHandle" 
              value={formData.cfHandle}
              onChange={(e) => setFormData({...formData, cfHandle: e.target.value})}
              placeholder="e.g. tourist"
              required 
            />
          </div>

          <div className="input-group">
            <label htmlFor="lcHandle">LeetCode Username</label>
            <input 
              type="text" 
              id="lcHandle" 
              value={formData.lcHandle}
              onChange={(e) => setFormData({...formData, lcHandle: e.target.value})}
              placeholder="e.g. neetcode"
              required 
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="••••••••"
              required 
            />
          </div>

          <button type="submit" className="btn btn-primary w-full" disabled={loading} style={{ marginTop: '1rem', padding: '1rem', opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Validating APIs & Preparing...' : 'Initialize Rewind Profile'}
          </button>
        </form>

        <p className="text-center" style={{ marginTop: '2rem', fontSize: '0.95rem' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--color-strong-cyan)', fontWeight: 600 }}>Log in</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
