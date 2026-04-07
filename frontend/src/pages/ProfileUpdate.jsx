import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserCog, Save, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const ProfileUpdate = () => {
  const [formData, setFormData] = useState({
    cfHandle: 'alex_algorithm',
    lcHandle: 'alex_codes_lc',
  });
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const handleUpdate = (e) => {
    e.preventDefault();
    setSaving(true);
    // Mock save
    setTimeout(() => {
      navigate('/profile');
    }, 1000);
  };

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', paddingTop: '4rem' }}>
      <motion.div 
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ width: '100%', maxWidth: '600px' }}
      >
        <Link to="/profile" className="flex items-center gap-2" style={{ color: '#4a7278', fontWeight: 600, marginBottom: '2rem', display: 'inline-flex' }}>
          <ArrowLeft size={18} /> Back to Profile
        </Link>

        <div className="text-center" style={{ marginBottom: '2.5rem' }}>
          <UserCog color="var(--color-strong-cyan)" size={40} style={{ margin: '0 auto 1rem' }} />
          <h2 style={{ fontSize: '1.8rem', color: 'var(--color-dark-teal)' }}>Update Identifiers</h2>
          <p style={{ color: '#4a7278' }}>Modify your connected external handles.</p>
        </div>

        <form onSubmit={handleUpdate}>
          <div className="input-group">
            <label htmlFor="cfHandle">Codeforces Handle</label>
            <input 
              type="text" 
              id="cfHandle" 
              value={formData.cfHandle}
              onChange={(e) => setFormData({...formData, cfHandle: e.target.value})}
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
              required 
            />
            <p style={{ fontSize: '0.85rem', color: '#ff6b6b', marginTop: '0.5rem', fontWeight: 500 }}>
              Warning: Modifying these will overwrite your current dataset on the next sync.
            </p>
          </div>

          <button type="submit" className="btn btn-primary w-full" disabled={saving} style={{ marginTop: '1.5rem', padding: '1rem', opacity: saving ? 0.7 : 1 }}>
            <Save size={18} /> {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default ProfileUpdate;
