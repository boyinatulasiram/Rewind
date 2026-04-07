import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Code2, Target, Zap, ChevronRight, BarChart3, BrainCircuit } from 'lucide-react';

const Home = () => {
  return (
    <div className="home-container">
      {/* HERO SECTION */}
      <section style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 2rem'
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ maxWidth: '800px' }}
        >
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1rem',
            backgroundColor: 'rgba(255, 107, 107, 0.1)',
            color: 'var(--color-grapefruit-pink)',
            borderRadius: '100px',
            fontWeight: '600',
            marginBottom: '1.5rem',
            fontSize: '0.875rem'
          }}>
            <Zap size={16} /> Ignite your coding journey
          </div>
          <h1 style={{ fontSize: '4rem', lineHeight: '1.1', marginBottom: '1.5rem', color: 'var(--color-dark-teal)' }}>
            Your Competitive <br/>
            <span style={{ color: 'var(--color-strong-cyan)' }}>Programming</span> DNA.
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#4a7278', marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Merge your LeetCode and Codeforces profiles into one unified dashboard. Uncover your algorithmic weak areas with Gemini AI.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/signup" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Start for free <ChevronRight size={20} />
            </Link>
            <Link to="/login" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              View Demo
            </Link>
          </div>
        </motion.div>
      </section>

      {/* SAMPLE DASHBOARD ANIMATION */}
      <section style={{ padding: '4rem 2rem', backgroundColor: '#e9f5e9' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>See how it works</h2>
            <p style={{ color: '#4a7278', fontSize: '1.1rem' }}>A real-time snapshot of your algorithms expertise.</p>
          </div>

          <motion.div 
            className="card"
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ 
              maxWidth: '900px', 
              margin: '0 auto',
              borderTop: '6px solid var(--color-strong-cyan)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
              
              <div style={{ padding: '1.5rem', backgroundColor: 'var(--color-mint-cream)', borderRadius: '12px' }}>
                <div className="flex items-center gap-2" style={{ marginBottom: '1rem', color: 'var(--color-dark-teal)' }}>
                  <Code2 size={24} color="var(--color-strong-cyan)" />
                  <h3 style={{ fontSize: '1.2rem' }}>LeetCode Mastery</h3>
                </div>
                {['Easy', 'Medium', 'Hard'].map((diff, i) => (
                  <div key={diff} style={{ marginBottom: '1rem' }}>
                    <div className="flex justify-between" style={{ fontSize: '0.9rem', marginBottom: '0.3rem', fontWeight: 600 }}>
                      <span>{diff}</span>
                      <span style={{ color: '#4a7278' }}>{diff === 'Easy' ? 245 : diff === 'Medium' ? 128 : 24}</span>
                    </div>
                    <div style={{ height: '8px', backgroundColor: '#e0ece0', borderRadius: '4px', overflow: 'hidden' }}>
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: diff === 'Easy' ? '80%' : diff === 'Medium' ? '50%' : '15%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.2 + 0.5 }}
                        style={{ 
                          height: '100%', 
                          backgroundColor: diff === 'Hard' ? 'var(--color-grapefruit-pink)' : diff === 'Medium' ? 'var(--color-royal-gold)' : 'var(--color-strong-cyan)'
                        }} 
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ padding: '1.5rem', backgroundColor: 'var(--color-mint-cream)', borderRadius: '12px' }}>
                <div className="flex items-center gap-2" style={{ marginBottom: '1rem', color: 'var(--color-dark-teal)' }}>
                  <BrainCircuit size={24} color="var(--color-grapefruit-pink)" />
                  <h3 style={{ fontSize: '1.2rem' }}>AI Insights</h3>
                </div>
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  style={{
                    padding: '1rem',
                    backgroundColor: 'rgba(255, 107, 107, 0.05)',
                    borderLeft: '4px solid var(--color-grapefruit-pink)',
                    borderRadius: '0 8px 8px 0',
                    fontSize: '0.95rem'
                  }}
                >
                  <p style={{ margin: 0 }}><strong>Focus Area:</strong> Your medium-to-hard ratio is low. Practice Dynamic Programming and Graph algorithms to push past 1400 rating on Codeforces.</p>
                </motion.div>

                <div className="flex items-center gap-4" style={{ marginTop: '2rem' }}>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '0.9rem', color: '#4a7278', marginBottom: '0.2rem' }}>CF Rating</h4>
                    <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-dark-teal)' }}>1350</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '0.9rem', color: '#4a7278', marginBottom: '0.2rem' }}>Rank</h4>
                    <span style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-strong-cyan)' }}>Pupil</span>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </section>
      
      {/* FEATURES GRID */}
      <section style={{ padding: '5rem 2rem', backgroundColor: 'var(--color-mint-cream)' }}>
        <div className="container text-center">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>Why Rewind?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            
            <motion.div whileHover={{ y: -5 }} className="card" style={{ padding: '2rem 1.5rem' }}>
              <div style={{ width: '60px', height: '60px', backgroundColor: 'rgba(78, 205, 196, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <Target color="var(--color-strong-cyan)" size={32} />
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Unified Profiling</h3>
              <p style={{ color: '#4a7278', fontSize: '0.95rem' }}>Seamlessly ingest stats from LeetCode and Codeforces. No more scattered data.</p>
            </motion.div>
            
            <motion.div whileHover={{ y: -5 }} className="card" style={{ padding: '2rem 1.5rem' }}>
              <div style={{ width: '60px', height: '60px', backgroundColor: 'rgba(255, 107, 107, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <BrainCircuit color="var(--color-grapefruit-pink)" size={32} />
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Gemini AI Analysis</h3>
              <p style={{ color: '#4a7278', fontSize: '0.95rem' }}>Let AI analyze your weaknesses and generate a personalized improvement curriculum.</p>
            </motion.div>
            
            <motion.div whileHover={{ y: -5 }} className="card" style={{ padding: '2rem 1.5rem' }}>
              <div style={{ width: '60px', height: '60px', backgroundColor: 'rgba(255, 230, 109, 0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <BarChart3 color="#d4a300" size={32} />
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Beautiful Dashboards</h3>
              <p style={{ color: '#4a7278', fontSize: '0.95rem' }}>Experience your data through clean, modern data visualization interfaces.</p>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
