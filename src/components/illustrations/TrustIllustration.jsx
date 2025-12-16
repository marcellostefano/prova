import { Code, Shield, Eye, Book } from 'lucide-react'

export default function TrustIllustration() {
  return (
    <div className="relative w-[280px] h-[280px] flex items-center justify-center">
      <div 
        className="absolute inset-0 scale-[0.6]"
        style={{ 
          filter: 'blur(60px)', 
          opacity: 0.15, 
          background: 'linear-gradient(135deg, #22C55E, #F99B35, #8B97EA)' 
        }} 
      />
      <div className="relative z-10">
        <svg width="160" height="180" viewBox="0 0 180 200" fill="none">
          <path d="M 90 20 L 150 45 L 150 100 Q 150 140 90 170 Q 30 140 30 100 L 30 45 Z" fill="url(#shieldFill)" opacity="0.2" />
          <path d="M 90 20 L 150 45 L 150 100 Q 150 140 90 170 Q 30 140 30 100 L 30 45 Z" stroke="url(#shieldStr)" strokeWidth="3" fill="none" />
          <path 
            d="M 65 95 L 82 112 L 115 70" 
            stroke="#22C55E" 
            strokeWidth="7" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            fill="none" 
            className="animate-draw"
            style={{ 
              filter: 'drop-shadow(0 0 10px rgba(34,197,94,0.6))',
              strokeDasharray: 100 
            }} 
          />
          <defs>
            <linearGradient id="shieldFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8B97EA" />
              <stop offset="100%" stopColor="#A78BDC" />
            </linearGradient>
            <linearGradient id="shieldStr" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F99B35" />
              <stop offset="50%" stopColor="#FC67B2" />
              <stop offset="100%" stopColor="#8B97EA" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Floating badges */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10px] left-[-40px] animate-float">
            <div 
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full"
              style={{ 
                border: '2px solid #F99B35', 
                background: 'var(--bg-card)', 
                boxShadow: '0 4px 12px rgba(249,155,53,0.3)' 
              }}
            >
              <Code size={14} color="#F99B35" />
              <span className="text-[9px] font-semibold" style={{ color: '#F99B35' }}>OPEN</span>
            </div>
          </div>
          
          <div className="absolute top-[-20px] right-[-50px] animate-float" style={{ animationDelay: '0.4s' }}>
            <div 
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full"
              style={{ 
                border: '2px solid #8B97EA', 
                background: 'var(--bg-card)', 
                boxShadow: '0 4px 12px rgba(139,151,234,0.3)' 
              }}
            >
              <Shield size={14} color="#8B97EA" />
              <span className="text-[9px] font-semibold" style={{ color: '#8B97EA' }}>VERIFIED</span>
            </div>
          </div>
          
          <div className="absolute bottom-[-20px] left-[-25px] animate-float" style={{ animationDelay: '0.2s' }}>
            <div 
              className="p-2 rounded-full"
              style={{ background: 'linear-gradient(135deg, #FC67B2, #A78BDC)' }}
            >
              <Book size={18} color="#FFF" />
            </div>
          </div>
          
          <div className="absolute bottom-[-10px] right-[-40px] animate-float" style={{ animationDelay: '0.6s' }}>
            <div 
              className="p-2 rounded-full"
              style={{ background: 'linear-gradient(135deg, #F99B35, #FC67B2)' }}
            >
              <Eye size={18} color="#FFF" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
