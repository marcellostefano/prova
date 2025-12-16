export default function LoadingSpinner() {
  return (
    <div className="w-12 h-12">
      <svg width="48" height="48" viewBox="0 0 48 48" className="animate-spin">
        <circle 
          cx="24" 
          cy="24" 
          r="20" 
          fill="none" 
          stroke="url(#spinGrad)" 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeDasharray="90 30" 
        />
        <defs>
          <linearGradient id="spinGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F99B35" />
            <stop offset="50%" stopColor="#FC67B2" />
            <stop offset="100%" stopColor="#8B97EA" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}
