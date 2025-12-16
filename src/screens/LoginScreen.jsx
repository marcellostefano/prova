import { useState } from 'react'
import { Compass, Mail, Lock, Apple } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Button, Input } from '../components/ui'

// Google icon component
const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
)

export default function LoginScreen() {
  const { navigate, showToast, setUser } = useApp()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const errs = {}
    if (!email) errs.email = 'Email richiesta'
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Email non valida'
    if (!password) errs.password = 'Password richiesta'
    else if (password.length < 6) errs.password = 'Minimo 6 caratteri'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleLogin = () => {
    if (!validate()) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      const userData = { email, name: email.split('@')[0] }
      localStorage.setItem('civictruth_user', JSON.stringify(userData))
      setUser(userData)
      showToast('Benvenuto!', 'success')
      navigate('home')
    }, 1200)
  }

  return (
    <div 
      className="h-full flex flex-col p-6"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="flex-1 flex flex-col justify-center">
        <div className="text-center mb-10 animate-fade-in-up">
          <div 
            className="inline-flex p-4 rounded-[20px] mb-5"
            style={{ background: 'var(--bg-elevated)' }}
          >
            <Compass size={40} color="var(--neeeda-orange)" />
          </div>
          <h1 className="text-[28px] font-extrabold mb-2">Bentornato</h1>
          <p className="text-[var(--text-secondary)]">Accedi al tuo account</p>
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <Input 
            label="Email" 
            type="email" 
            value={email} 
            onChange={setEmail} 
            placeholder="tua@email.com" 
            icon={Mail} 
            error={errors.email} 
          />
          <Input 
            label="Password" 
            type="password" 
            value={password} 
            onChange={setPassword} 
            placeholder="••••••••" 
            icon={Lock} 
            error={errors.password} 
          />
          <button 
            className="bg-transparent border-none text-[var(--neeeda-blue)] text-sm cursor-pointer mb-6"
          >
            Password dimenticata?
          </button>
          <Button onClick={handleLogin} fullWidth loading={loading}>
            Accedi
          </Button>
        </div>

        <div className="mt-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-4 mb-5">
            <div className="flex-1 h-px" style={{ background: 'var(--border-default)' }} />
            <span className="text-[var(--text-muted)] text-[13px]">oppure</span>
            <div className="flex-1 h-px" style={{ background: 'var(--border-default)' }} />
          </div>
          <div className="flex gap-3">
            <Button 
              variant="secondary" 
              className="flex-1"
              onClick={() => showToast('Login con Apple in arrivo!', 'info')}
            >
              <Apple size={18} /> Apple
            </Button>
            <Button 
              variant="secondary" 
              className="flex-1"
              onClick={() => showToast('Login con Google in arrivo!', 'info')}
            >
              <GoogleIcon /> Google
            </Button>
          </div>
        </div>
      </div>

      <div className="text-center pt-5 animate-fade-in" style={{ animationDelay: '0.3s' }}>
        <span className="text-[var(--text-secondary)] text-sm">Non hai un account? </span>
        <button 
          onClick={() => navigate('register')} 
          className="bg-transparent border-none text-[var(--neeeda-orange)] font-semibold cursor-pointer text-sm"
        >
          Registrati
        </button>
      </div>
    </div>
  )
}
