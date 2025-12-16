import { useMemo } from 'react'
import { Facebook, Twitter, Youtube, MessageCircle, TrendingUp, AlertCircle } from 'lucide-react'

export default function DrowningIllustration() {
  const lines = useMemo(() => [...Array(15)].map(() => ({
    x1: Math.random() * 100, y1: Math.random() * 100,
    x2: Math.random() * 100, y2: Math.random() * 100,
    opacity: 0.2 + Math.random() * 0.4, duration: 2 + Math.random() * 2,
  })), [])

  return (
    <div className="relative w-[280px] h-[280px] flex items-center justify-center">
      <svg className="absolute inset-0 w-full h-full opacity-40">
        {lines.map((l, i) => (
          <line 
            key={i} 
            x1={`${l.x1}%`} 
            y1={`${l.y1}%`} 
            x2={`${l.x2}%`} 
            y2={`${l.y2}%`} 
            stroke="#EF4444" 
            strokeWidth="2" 
            opacity={l.opacity} 
            style={{ animation: `pulse ${l.duration}s ease-in-out infinite` }} 
          />
        ))}
      </svg>
      <div className="relative z-10">
        <div 
          className="w-20 h-20 rounded-full mx-auto mb-3"
          style={{ background: 'linear-gradient(135deg, #F99B35, #FC67B2)' }}
        />
        <div 
          className="w-[50px] h-[100px] mx-auto rounded-full"
          style={{ background: 'linear-gradient(180deg, #FC67B2, #8B97EA)' }}
        />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-20px] left-[-40px] animate-float">
            <Facebook size={28} color="#8B97EA" fill="#8B97EA" opacity={0.7} />
          </div>
          <div className="absolute top-[-10px] right-[-30px] animate-float" style={{ animationDelay: '0.3s' }}>
            <Twitter size={24} color="#FC67B2" fill="#FC67B2" opacity={0.7} />
          </div>
          <div className="absolute top-10 right-[-50px] animate-float" style={{ animationDelay: '0.6s' }}>
            <Youtube size={30} color="#F99B35" fill="#F99B35" opacity={0.7} />
          </div>
          <div className="absolute bottom-[30px] right-[-40px] animate-float" style={{ animationDelay: '0.2s' }}>
            <MessageCircle size={26} color="#A78BDC" fill="#A78BDC" opacity={0.7} />
          </div>
          <div className="absolute bottom-5 left-[-50px] animate-float" style={{ animationDelay: '0.5s' }}>
            <TrendingUp size={28} color="#FC67B2" fill="#FC67B2" opacity={0.7} />
          </div>
          <div className="absolute top-[50px] left-[-40px] animate-float" style={{ animationDelay: '0.1s' }}>
            <AlertCircle size={24} color="#F99B35" fill="#F99B35" opacity={0.7} />
          </div>
        </div>
      </div>
    </div>
  )
}
