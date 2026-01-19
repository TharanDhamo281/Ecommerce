import React from 'react';
import { motion } from 'framer-motion';
import logos from "../assets/logo.png"
const CompanyInfo = () => {
  return (
    <div className="company-info" style={{ width: '500px', margin: '2rem auto' }}>
      {/* Logo Image with Animation */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
        <motion.img
          src={logos} // Replace with your logo
          alt="M.D. Company Logo"
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '12px',
            boxShadow: '0 8px 32px rgba(255,107,107,0.3)'
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
            y: [0, -10, 0]
          }}
          transition={{ 
            rotate: { duration: 20, repeat: Infinity },
            scale: { duration: 2, repeat: Infinity },
            y: { duration: 3, repeat: Infinity }
          }}
        />
        
        {/* Gradient Animated Company Name */}
        <motion.div style={{ position: 'relative', display: 'inline-block' }}>
          <motion.h2
            className="company-name"
            style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              margin: 0,
              background: 'linear-gradient(45deg, #ff0000, #00ff00, #0000ff, #8a2be2, #ff1493, #ff0000)',
              backgroundSize: '300% 300%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%']
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            M.D. company
          </motion.h2>
          
          {/* Smooth Underline Animation */}
          <motion.div
            className="underline"
            style={{
              height: '3px',
              background: 'linear-gradient(90deg, #ff6b6b, #4ecdc4, #45b7d1)',
              borderRadius: '2px',
              width: 0,
              originX: 0
            }}
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
          />
        </motion.div>
      </div>

      {/* Address with subtle animation */}
      <motion.p 
        className="address"
        style={{
          fontSize: '1.1rem',
          color: '#666',
          lineHeight: '1.6',
          margin: 0
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        Buildings Alyssa, Begonia and Clover<br/>
        Embassy Tech Village, Bengaluru – 560103, India
      </motion.p>
    </div>
  );
};

export default CompanyInfo;
