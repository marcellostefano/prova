import { useApp } from '../context/AppContext'
import { Button } from '../components/ui'
import { DrowningIllustration, ClarityIllustration, TrustIllustration } from '../components/illustrations'

function OnboardingSlide({ 
  illustration: Illus, 
  title, 
  desc, 
  step, 
  total, 
  btnText, 
  onNext, 
  onSkip, 
  showSkip = true 
}) {
  return (
    <div 
      className="h-full flex flex-col relative animate-slide-right"
      style={{ background: 'var(--bg-primary)' }}
    >
      {showSkip && (
        <button 
          onClick={onSkip} 
          className="absolute top-4 right-5 z-10 bg-transparent border-none text-[var(--text-muted)] text-sm font-medium cursor-pointer px-3 py-2"
        >
          Salta
        </button>
      )}
      
      <div className="flex-[0_0_55%] flex items-center justify-center">
        <Illus />
      </div>
      
      <div className="flex-1 flex flex-col items-center justify-between px-7 pb-10 text-center">
        <div>
          <h1 className="text-[26px] font-extrabold mb-3.5 text-[var(--text-primary)]">
            {title}
          </h1>
          <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed max-w-[300px]">
            {desc}
          </p>
        </div>
        
        <div className="w-full">
          <div className="flex justify-center gap-2 mb-6">
            {[...Array(total)].map((_, i) => (
              <div 
                key={i} 
                className="w-2 h-2 rounded-full transition-all duration-300"
                style={{
                  background: i === step - 1 
                    ? 'linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA)' 
                    : 'var(--border-default)'
                }}
              />
            ))}
          </div>
          <Button onClick={onNext} fullWidth>{btnText}</Button>
        </div>
      </div>
    </div>
  )
}

export function Onboarding1() {
  const { navigate } = useApp()
  return (
    <OnboardingSlide 
      illustration={DrowningIllustration} 
      title="Stanco del Rumore?" 
      desc="Il 60% degli italiani non vota più. Non per disinteresse, ma per frustrazione verso una politica incomprensibile." 
      step={1} 
      total={3} 
      btnText="Continua" 
      onNext={() => navigate('onboarding2')} 
      onSkip={() => navigate('login')} 
    />
  )
}

export function Onboarding2() {
  const { navigate } = useApp()
  return (
    <OnboardingSlide 
      illustration={ClarityIllustration} 
      title="Fatti, Non Chiacchiere" 
      desc="Confronta programmi reali e voti passati. Nessuna propaganda, solo dati verificabili e fonti trasparenti." 
      step={2} 
      total={3} 
      btnText="Continua" 
      onNext={() => navigate('onboarding3')} 
      onSkip={() => navigate('login')} 
    />
  )
}

export function Onboarding3() {
  const { navigate } = useApp()
  return (
    <OnboardingSlide 
      illustration={TrustIllustration} 
      title="Trasparenza Totale" 
      desc="Codice aperto, dati tracciabili. Nessuno ci paga. Tu decidi come supportarci." 
      step={3} 
      total={3} 
      btnText="Inizia Ora" 
      onNext={() => navigate('login')} 
      showSkip={false} 
    />
  )
}
