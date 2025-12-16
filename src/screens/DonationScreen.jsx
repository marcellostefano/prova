import { useState } from 'react'
import { ChevronLeft, Gift, Coffee, Heart } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Button, Card } from '../components/ui'

export default function DonationScreen() {
  const { goBack, showToast } = useApp()
  const [amount, setAmount] = useState(5)
  const amounts = [3, 5, 10, 20]

  const handleDonate = () => {
    showToast('Grazie! Pagamento in arrivo...', 'success')
  }

  return (
    <div className="h-full flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      {/* Header */}
      <div className="px-6 py-4 flex items-center gap-3">
        <button 
          onClick={goBack}
          className="bg-transparent border-none cursor-pointer"
          style={{ color: 'var(--text-primary)' }}
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Supporta Civic Truth</h1>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 overflow-y-auto hide-scrollbar">
        <div className="text-center mb-8 animate-scale-in">
          <div 
            className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-5"
            style={{ 
              background: 'linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA)',
              boxShadow: 'var(--shadow-glow)'
            }}
          >
            <Gift size={40} color="#000" />
          </div>
          <h2 className="text-[22px] font-bold mb-2">Aiutaci a Crescere</h2>
          <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
            Siamo indipendenti al 100%. Le tue donazioni ci permettono di rimanere liberi e imparziali.
          </p>
        </div>

        {/* Amount Selection */}
        <div className="mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <p className="text-xs text-[var(--text-muted)] font-medium mb-3">
            SCEGLI UN IMPORTO
          </p>
          <div className="grid grid-cols-4 gap-2.5">
            {amounts.map(a => (
              <button 
                key={a}
                onClick={() => setAmount(a)}
                className="py-4 rounded-xl border-none text-lg font-bold cursor-pointer transition-all"
                style={{ 
                  background: amount === a 
                    ? 'linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA)' 
                    : 'var(--bg-card)',
                  border: amount === a ? 'none' : '1px solid var(--border-default)',
                  color: amount === a ? '#000' : 'var(--text-primary)'
                }}
              >
                €{a}
              </button>
            ))}
          </div>
        </div>

        {/* Benefits Card */}
        <Card className="mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-3 mb-4">
            <Coffee size={20} color="var(--neeeda-orange)" />
            <span className="font-semibold">Con €{amount} ci offri:</span>
          </div>
          <ul className="pl-5 text-[var(--text-secondary)] text-sm leading-loose list-disc">
            <li style={{ opacity: amount >= 3 ? 1 : 0.4 }}>
              {amount >= 3 ? '1 caffè al team' : '—'}
            </li>
            <li style={{ opacity: amount >= 5 ? 1 : 0.4 }}>
              {amount >= 5 ? '1 ora di sviluppo' : '—'}
            </li>
            <li style={{ opacity: amount >= 10 ? 1 : 0.4 }}>
              {amount >= 10 ? '1 verifica fact-check' : '—'}
            </li>
            <li style={{ opacity: amount >= 20 ? 1 : 0.4 }}>
              {amount >= 20 ? '1 settimana di server' : '—'}
            </li>
          </ul>
        </Card>

        {/* Donate Button */}
        <Button 
          onClick={handleDonate} 
          fullWidth 
          size="lg"
          className="animate-fade-in-up"
          style={{ animationDelay: '0.3s' }}
        >
          Dona €{amount} <Heart size={18} />
        </Button>

        <p 
          className="text-center text-xs text-[var(--text-muted)] mt-4 animate-fade-in"
          style={{ animationDelay: '0.4s' }}
        >
          Pagamento sicuro via Stripe • Nessun dato memorizzato
        </p>
      </div>
    </div>
  )
}
