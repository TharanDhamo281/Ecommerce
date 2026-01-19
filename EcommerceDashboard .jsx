import React from 'react';
import { Link } from 'react-router-dom';

const EcommerceDashboard = () => {
  const menuItems = [
     { name: ' Lightning Fast Delivery Same day delivery in your city ', icon: '🛍️🚚', subtitle: 'All Categories', path: '/categories' },
    { name: '💳 100% Secure Payments 🛡️ Trusted payment gateways ', icon: '💰', subtitle: 'Mega Discounts', path: '/deals' },
    { name: ' Up to 70% OFF', icon: '💰🎉', subtitle: 'Fashion Collection', path: '/men' },
    { name: '✅ 30-Day Returns', icon: '↩️', subtitle: 'Latest Styles', path: '/shirts' },
    { name: 'Trending T-Shirts', icon: '🧥', subtitle: 'Top Sellers', path: '/tshirts' },
    { name: 'Televisions', icon: '📺', subtitle: 'Smart TVs', path: '/tv' },
    { name: 'Laptops', icon: '💻', subtitle: 'Gaming & Work', path: '/laptops' },
    { name: 'Groceries', icon: '🥛', subtitle: 'Daily Essentials', path: '/groceries' },
    { name: 'Grooming', icon: '🪒', subtitle: 'Personal Care', path: '/grooming' },
    { name: 'Ethnic Wear', icon: '🧕', subtitle: 'Traditional', path: '/ethnic' },
  ];

  return (
    <div className="ecommerce-dashboard min-h-screen bg-gradient-to-br from-black via-gray-900 to-black py-12 px-4">
      {/* Header - Dark theme */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-blue-500 bg-clip-text text-transparent drop-shadow-2xl">
            Why CartsPoint ?..
          </h1>
          <div className="flex gap-2">
            <Link 
              to="/dashboard" 
              className="px-6 py-2 bg-gray-800/50 backdrop-blur-sm text-white border border-white/20 rounded-xl font-semibold hover:bg-white/10 transition-all shadow-xl"
            >
              🧺
            </Link>
            <Link 
              to="/home" 
              className="px-6 py-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-xl font-semibold shadow-2xl hover:shadow-pink-500/25 transition-all"
            >
              Home
            </Link>
          </div>
        </div>
      </div>

      {/* 🔥 ANIMATED GRADIENT CARDS */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
        {menuItems.map((item, index) => (
          <Link key={item.name} to={item.path} className="gradient-card-link">
            <div className="animated-gradient-card">
              {/* Animated Multi-Gradient Background */}
              <div className="gradient-bg" />
              
              {/* Icon */}
              <div className="card-icon">{item.icon}</div>
              
              {/* Content */}
              <h3 className="card-title">{item.name}</h3>
              
              {/* Shine Effect */}
              <div className="shine-effect" />
              
              {/* Pulse Ring */}
              <div className="pulse-ring" />
            </div>
          </Link>
        ))}
      </div>

      <style jsx>{`
        .gradient-card-link {
          display: block;
          height: 220px;
          perspective: 1000px;
        }

        .animated-gradient-card {
          position: relative;
          height: 100%;
          border-radius: 24px;
          padding: 32px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: white;
          font-weight: 700;
          cursor: pointer;
          overflow: hidden;
          transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
          box-shadow: 0 20px 40px rgba(0,0,0,0.6);
        }

        /* 🔥 YOUR EXACT MULTI-GRADIENT ANIMATION */
        .gradient-bg {
          position: absolute;
          inset: 0;
          background: 
            linear-gradient(135deg, #0a0a0a 0%, #FF1493 60%, #FF69B4 100%),
            linear-gradient(135deg, #1a1a1a 0%, #2d1b69 50%, #EC4899 100%),
            linear-gradient(135deg, #111111 40%, #8B5CF6 100%);
          background-size: 400% 400%;
          z-index: -1;
          animation: multiGradientShift 6s ease-in-out infinite;
          border-radius: 24px;
        }

        @keyframes multiGradientShift {
          0%, 100% { background-position: 0% 50%; }
          20% { background-position: 100% 0%; }
          40% { background-position: 100% 100%; }
          60% { background-position: 0% 100%; }
          80% { background-position: 0% 0%; }
        }

        /* Hover Effects */
        .gradient-card-link:hover .animated-gradient-card {
          transform: translateY(-12px) rotateX(8deg) rotateY(5deg) scale(1.03);
          box-shadow: 
            0 40px 80px rgba(0,0,0,0.9),
            0 0 0 1px rgba(255,255,255,0.3);
        }

        .gradient-card-link:hover .gradient-bg {
          animation-duration: 2s;
          background-size: 500% 500%;
        }

        /* Icon */
        .card-icon {
          font-size: 3.5rem;
          margin-bottom: 16px;
          filter: drop-shadow(0 8px 16px rgba(0,0,0,0.6));
          transition: all 0.6s ease;
          z-index: 2;
        }

        .gradient-card-link:hover .card-icon {
          transform: scale(1.2) rotate(360deg);
        }

        /* Title */
        .card-title {
          font-size: 1.1rem;
          font-weight: 800;
          margin: 0;
          letter-spacing: -0.02em;
          text-shadow: 0 4px 12px rgba(0,0,0,0.8);
          z-index: 2;
          line-height: 1.3;
        }

        /* ✨ Shine Effect */
        .shine-effect {
          position: absolute;
          top: -100%;
          left: -100%;
          width: 300%;
          height: 300%;
          background: linear-gradient(
            45deg,
            transparent 30%,
            rgba(255,255,255,0.5),
            transparent 70%
          );
          transform: rotate(45deg);
          transition: all 0.8s;
          z-index: 1;
          opacity: 0;
        }

        .gradient-card-link:hover .shine-effect {
          opacity: 1;
          top: -50%;
          left: -50%;
          animation: shineSweep 1.5s ease-out;
        }

        @keyframes shineSweep {
          0% { transform: rotate(45deg) translateX(-100%) translateY(-100%); }
          100% { transform: rotate(45deg) translateX(0%) translateY(0%); }
        }

        /* Pulse Ring */
        .pulse-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100px;
          height: 100px;
          border: 2px solid rgba(255,255,255,0.4);
          border-radius: 50%;
          transform: translate(-50%, -50%) scale(0);
          animation: pulseRing 3s infinite;
          z-index: 1;
        }

        @keyframes pulseRing {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default EcommerceDashboard;
