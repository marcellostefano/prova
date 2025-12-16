import { useEffect } from 'react'
import { Shield } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { CompassIcon, LoadingSpinner } from '../components/illustrations'

export default function SplashScreen() {
  const { navigate } = useApp()

  useEffect(() => {
    const timer = setTimeout(() => navigate('onboarding1'), 2200)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="h-full flex flex-col items-center justify-between relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 50% 40%, rgba(249,155,53,0.06) 0%, transparent 50%),
            radial-gradient(circle at 70% 70%, rgba(252,103,178,0.04) 0%, transparent 50%)
          `
        }}
      />
      
      <div className="flex-1 flex flex-col items-center justify-center z-10">
        <div className="mb-7 animate-scale-in">
          <CompassIcon />
        </div>
        <h1 
          className="text-[34px] font-extrabold mb-2 animate-fade-in-up"
          style={{ 
            background: 'linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            animationDelay: '0.1s'
          }}
        >
          Civic Truth
        </h1>
        <p 
          className="text-[var(--text-secondary)] text-base animate-fade-in-up"
          style={{ animationDelay: '0.2s' }}
        >
          La Bussola Elettorale Oggettiva
        </p>
        <div className="mt-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <LoadingSpinner />
        </div>
      </div>
      
      <div 
        className="pb-10 flex items-center gap-2 text-[var(--text-muted)] text-xs z-10 animate-fade-in"
        style={{ animationDelay: '0.4s' }}
      >
        <Shield size={14} />
        <span>Dati verificati • Open Source</span>
      </div>
    </div>
  )
}
