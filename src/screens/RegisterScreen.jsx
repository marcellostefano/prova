import { useState } from 'react'
import { ChevronLeft, User, Mail, Lock, Check } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Button, Input, Card, TopicIcon } from '../components/ui'
import { TOPICS } from '../data'

export function RegisterScreen() {
  const { navigate, showToast, goBack, setUser } = useApp()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [agreed, setAgreed] = useState(false)

  const validate = () => {
    const errs = {}
    if (!name) errs.name = 'Nome richiesto'
    if (!email) errs.email = 'Email richiesta'
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Email non valida'
    if (!password) errs.password = 'Password richiesta'
    else if (password.length < 6) errs.password = 'Minimo 6 caratteri'
    if (!agreed) errs.agreed = 'Devi accettare i termini'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleRegister = () => {
    if (!validate()) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      const userData = { email, name }
      localStorage.setItem('civictruth_user', JSON.stringify(userData))
      setUser(userData)
      showToast('Account creato!', 'success')
      navigate('topic-selection')
    }, 1500)
  }

  const strength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3
  const strengthColors = ['var(--error)', 'var(--warning)', 'var(--neeeda-blue)', 'var(--success)']
  const strengthLabels = ['', 'Debole', 'Media', 'Forte']

  return (
    <div className="h-full flex flex-col p-6" style={{ background: 'var(--bg-primary)' }}>
      <button 
        onClick={goBack}
        className="bg-transparent border-none flex items-center gap-2 cursor-pointer mb-5 p-2 -ml-2"
        style={{ color: 'var(--text-primary)' }}
      >
        <ChevronLeft size={20} /> Indietro
      </button>

      <div className="flex-1 flex flex-col">
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-[28px] font-extrabold mb-2">Crea Account</h1>
          <p className="text-[var(--text-secondary)]">
            Unisciti a <span className="text-[var(--neeeda-orange)] font-semibold">12,847</span> cittadini informati
          </p>
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <Input label="Nome" value={name} onChange={setName} placeholder="Il tuo nome" icon={User} error={errors.name} />
          <Input label="Email" type="email" value={email} onChange={setEmail} placeholder="tua@email.com" icon={Mail} error={errors.email} />
          <Input label="Password" type="password" value={password} onChange={setPassword} placeholder="Crea una password" icon={Lock} error={errors.password} />
          
          {password.length > 0 && (
            <div className="mb-5">
              <div className="flex gap-1 mb-1.5">
                {[1,2,3].map(i => (
                  <div 
                    key={i}
                    className="flex-1 h-1 rounded-sm transition-all duration-300"
                    style={{ background: i <= strength ? strengthColors[strength] : 'var(--border-default)' }}
                  />
                ))}
              </div>
              <span className="text-xs" style={{ color: strengthColors[strength] }}>{strengthLabels[strength]}</span>
            </div>
          )}

          <label className="flex items-start gap-3 mb-6 cursor-pointer">
            <div 
              onClick={() => setAgreed(!agreed)}
              className="w-[22px] h-[22px] rounded-md flex items-center justify-center transition-all duration-200 flex-shrink-0 mt-0.5"
              style={{ 
                border: `2px solid ${agreed ? 'var(--neeeda-purple)' : errors.agreed ? 'var(--error)' : 'var(--border-default)'}`,
                background: agreed ? 'var(--neeeda-purple)' : 'transparent'
              }}
            >
              {agreed && <Check size={14} color="#FFF" />}
            </div>
            <span className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
              Accetto i <span className="text-[var(--neeeda-blue)]">Termini di Servizio</span> e la <span className="text-[var(--neeeda-blue)]">Privacy Policy</span>
            </span>
          </label>

          <Button onClick={handleRegister} fullWidth loading={loading}>Crea Account</Button>
        </div>
      </div>

      <div className="text-center pt-5 animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <span className="text-[var(--text-secondary)] text-sm">Hai già un account? </span>
        <button 
          onClick={() => navigate('login')}
          className="bg-transparent border-none text-[var(--neeeda-orange)] font-semibold cursor-pointer text-sm"
        >
          Accedi
        </button>
      </div>
    </div>
  )
}

export function TopicSelectionScreen() {
  const { navigate, selectedTopics, setSelectedTopics, showToast } = useApp()
  const [selected, setSelected] = useState(selectedTopics || [])

  const toggle = (id) => {
    if (selected.includes(id)) setSelected(selected.filter(t => t !== id))
    else if (selected.length < 5) setSelected([...selected, id])
    else showToast('Massimo 5 temi', 'info')
  }

  const handleContinue = () => {
    if (selected.length < 3) { showToast('Seleziona almeno 3 temi', 'error'); return }
    setSelectedTopics(selected)
    localStorage.setItem('civictruth_topics', JSON.stringify(selected))
    navigate('home')
  }

  return (
    <div className="h-full flex flex-col p-6" style={{ background: 'var(--bg-primary)' }}>
      <div className="mb-6 animate-fade-in-up">
        <h1 className="text-[26px] font-extrabold mb-2">I Tuoi Temi</h1>
        <p className="text-[var(--text-secondary)] text-[15px]">Scegli 3-5 temi che ti interessano di più</p>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar">
        <div className="grid grid-cols-2 gap-3">
          {TOPICS.map((topic, i) => {
            const isSelected = selected.includes(topic.id)
            return (
              <Card
                key={topic.id}
                onClick={() => toggle(topic.id)}
                className="animate-fade-in-up"
                style={{
                  animationDelay: `${(i % 5 + 1) * 0.1}s`,
                  border: isSelected ? `2px solid ${topic.color}` : '1px solid var(--border-default)',
                  background: isSelected ? `${topic.color}10` : 'var(--bg-card)',
                  padding: '16px',
                }}
              >
                <TopicIcon topic={topic} selected={isSelected} />
                <h3 
                  className="text-sm font-semibold mt-2.5"
                  style={{ color: isSelected ? topic.color : 'var(--text-primary)' }}
                >
                  {topic.label}
                </h3>
                <p className="text-[11px] text-[var(--text-muted)] mt-1">{topic.description}</p>
              </Card>
            )
          })}
        </div>
      </div>

      <div className="pt-5">
        <div className="flex justify-center gap-1.5 mb-4">
          {[1,2,3,4,5].map(i => (
            <div 
              key={i}
              className="w-2 h-2 rounded-full transition-all duration-300"
              style={{ background: i <= selected.length ? 'linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA)' : 'var(--border-default)' }}
            />
          ))}
        </div>
        <Button onClick={handleContinue} fullWidth disabled={selected.length < 3}>
          Continua ({selected.length}/5)
        </Button>
      </div>
    </div>
  )
}
