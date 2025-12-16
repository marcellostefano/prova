import { useMemo } from 'react'

export default function ClarityIllustration() {
  const particles = useMemo(() => [...Array(10)].map(() => ({
    size: 4 + Math.random() * 5,
    color: ['#EF4444', '#F59E0B', '#737373'][Math.floor(Math.random() * 3)],
    left: -30 + Math.random() * 60,
    top: -50 - Math.random() * 30,
    dur: 1.5 + Math.random(),
    delay: Math.random() * 2,
  })), [])

  return (
    <div className="relative w-[280px] h-[320px] flex items-center justify-center">
      <div 
        className="absolute inset-0 scale-[0.8]"
        style={{ 
          filter: 'blur(60px)', 
          opacity: 0.2, 
          background: 'linear-gradient(135deg, #F99B35, #FC67B2, #8B97EA)' 
        }} 
      />
      
      {/* Funnel */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2">
        <div className="relative">
          {particles.map((p, i) => (
            <div 
              key={i} 
              className="absolute rounded-full opacity-60"
              style={{ 
                width: p.size, 
                height: p.size, 
                background: p.color, 
                left: p.left, 
                top: p.top, 
                animation: `fall ${p.dur}s linear infinite`,
                animationDelay: `${p.delay}s` 
              }} 
            />
          ))}
          <svg width="100" height="120" viewBox="0 0 120 140" fill="none">
            <path d="M 20 20 L 100 20 L 70 80 L 70 120 L 50 120 L 50 80 Z" fill="url(#funnelFill)" opacity="0.8" />
            <path d="M 20 20 L 100 20 L 70 80 L 70 120 L 50 120 L 50 80 Z" stroke="url(#funnelStroke)" strokeWidth="2.5" fill="none" />
            <line x1="35" y1="35" x2="85" y2="35" stroke="#FC67B2" strokeWidth="2" opacity="0.4" />
            <line x1="40" y1="50" x2="80" y2="50" stroke="#8B97EA" strokeWidth="2" opacity="0.4" />
            <line x1="48" y1="65" x2="72" y2="65" stroke="#F99B35" strokeWidth="2" opacity="0.4" />
            <defs>
              <linearGradient id="funnelFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#8B97EA" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#A78BDC" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="funnelStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F99B35" />
                <stop offset="50%" stopColor="#FC67B2" />
                <stop offset="100%" stopColor="#8B97EA" />
              </linearGradient>
            </defs>
          </svg>
          {[0, 1, 2].map(i => (
            <div 
              key={i} 
              className="absolute w-1.5 h-1.5 rounded-full opacity-70"
              style={{ 
                background: 'linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA)', 
                left: 42 + i * 6, 
                top: 105 + i * 12, 
                animation: `fadeOut 2s ease-out infinite`,
                animationDelay: `${i * 0.4}s` 
              }} 
            />
          ))}
        </div>
      </div>
      
      {/* Compass */}
      <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2">
        <svg width="140" height="140" viewBox="0 0 160 160" fill="none">
          <circle cx="80" cy="80" r="60" fill="url(#glowG)" opacity="0.15" />
          <circle cx="80" cy="80" r="55" stroke="url(#compG)" strokeWidth="2.5" fill="none" />
          <g className="animate-pulse-gentle">
            <path 
              d="M 80 30 L 72 80 L 80 76 L 88 80 Z" 
              fill="url(#compG)" 
              style={{ filter: 'drop-shadow(0 0 8px rgba(249,155,53,0.5))' }} 
            />
          </g>
          <text x="80" y="22" textAnchor="middle" fill="url(#compG)" fontSize="12" fontWeight="700">VERITÀ</text>
          <circle cx="80" cy="80" r="3" fill="url(#compG)" />
          <defs>
            <linearGradient id="compG" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F99B35" />
              <stop offset="50%" stopColor="#FC67B2" />
              <stop offset="100%" stopColor="#8B97EA" />
            </linearGradient>
            <radialGradient id="glowG">
              <stop offset="0%" stopColor="#F99B35" />
              <stop offset="100%" stopColor="#8B97EA" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  )
}
