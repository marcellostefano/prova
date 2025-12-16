export default function CompassIcon() {
  return (
    <div className="relative">
      <div 
        className="absolute inset-[-20px] rounded-full opacity-50"
        style={{ 
          filter: 'blur(40px)', 
          background: 'linear-gradient(135deg, #F99B35, #FC67B2, #8B97EA)' 
        }} 
      />
      <svg width="120" height="120" viewBox="0 0 100 100" fill="none" className="relative z-10">
        <circle cx="50" cy="50" r="48" stroke="url(#gradLarge)" strokeWidth="2" fill="none" />
        <circle cx="50" cy="50" r="38" stroke="url(#gradLarge)" strokeWidth="1" opacity="0.3" fill="none" />
        <path d="M 50 12 L 40 50 L 50 45 L 60 50 Z" fill="url(#gradLarge)" />
        <path d="M 50 88 L 40 50 L 50 55 L 60 50 Z" fill="var(--text-muted)" opacity="0.3" />
        <text x="50" y="8" textAnchor="middle" fill="url(#gradLarge)" fontSize="10" fontWeight="700">N</text>
        <circle cx="50" cy="50" r="4" fill="url(#gradLarge)" />
        <defs>
          <linearGradient id="gradLarge" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F99B35" />
            <stop offset="50%" stopColor="#FC67B2" />
            <stop offset="100%" stopColor="#8B97EA" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}
