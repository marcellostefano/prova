import { useApp } from '../context/AppContext'
import { 
  Target, Sun, Moon, Bell, Coffee, Code, Info, LogOut, ChevronRight 
} from 'lucide-react'
import { Card, Avatar, TabBar } from '../components/ui'

export default function ProfileScreen() {
  const { navigate, theme, toggleTheme, user, showToast, setUser } = useApp()
  const savedCount = JSON.parse(localStorage.getItem('civictruth_saved') || '[]').length
  const hasAnswers = localStorage.getItem('civictruth_answers') !== null

  const handleLogout = () => {
    localStorage.removeItem('civictruth_user')
    localStorage.removeItem('civictruth_topics')
    localStorage.removeItem('civictruth_answers')
    setUser(null)
    showToast('Disconnesso', 'info')
    navigate('login')
  }

  const MenuItem = ({ icon: Icon, label, value, onClick, danger }) => (
    <button 
      onClick={onClick}
      className="w-full flex items-center gap-3.5 py-4 bg-transparent border-none cursor-pointer text-left"
      style={{ borderBottom: '1px solid var(--border-subtle)' }}
    >
      <div 
        className="w-10 h-10 rounded-xl flex items-center justify-center"
        style={{ background: danger ? 'rgba(239,68,68,0.1)' : 'var(--bg-elevated)' }}
      >
        <Icon size={20} color={danger ? 'var(--error)' : 'var(--text-secondary)'} />
      </div>
      <div className="flex-1">
        <span 
          className="text-[15px] font-medium"
          style={{ color: danger ? 'var(--error)' : 'var(--text-primary)' }}
        >
          {label}
        </span>
      </div>
      {value && (
        <span className="text-sm text-[var(--text-muted)]">{value}</span>
      )}
      {onClick && !danger && (
        <ChevronRight size={20} color="var(--text-muted)" />
      )}
    </button>
  )

  return (
    <div className="h-full flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      {/* Header with profile */}
      <div className="px-6 py-6" style={{ borderBottom: '1px solid var(--border-default)' }}>
        <div className="flex items-center gap-4 animate-fade-in-up">
          <Avatar 
            initials={user?.name?.charAt(0)?.toUpperCase() || 'U'} 
            size={64} 
            color="var(--neeeda-orange)" 
          />
          <div>
            <h1 className="text-[22px] font-bold mb-1">{user?.name || 'Utente'}</h1>
            <p className="text-sm text-[var(--text-muted)]">
              {user?.email || 'utente@email.com'}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-3 mt-5 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <Card style={{ flex: 1, padding: '14px', textAlign: 'center' }}>
            <div className="text-xl font-bold text-[var(--neeeda-orange)]">{savedCount}</div>
            <div className="text-xs text-[var(--text-muted)]">Salvati</div>
          </Card>
          <Card style={{ flex: 1, padding: '14px', textAlign: 'center' }}>
            <div className="text-xl font-bold text-[var(--neeeda-pink)]">
              {hasAnswers ? '✓' : '—'}
            </div>
            <div className="text-xs text-[var(--text-muted)]">Quiz</div>
          </Card>
          <Card style={{ flex: 1, padding: '14px', textAlign: 'center' }}>
            <div className="text-xl font-bold text-[var(--neeeda-blue)]">12</div>
            <div className="text-xs text-[var(--text-muted)]">Verifiche</div>
          </Card>
        </div>
      </div>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto px-6 pb-[100px] hide-scrollbar">
        <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <p className="text-xs text-[var(--text-muted)] font-semibold mb-2 mt-4">
            PREFERENZE
          </p>
          <MenuItem 
            icon={Target} 
            label="I Miei Temi" 
            value="5 selezionati" 
            onClick={() => navigate('topic-selection')} 
          />
          <MenuItem 
            icon={theme === 'dark' ? Moon : Sun} 
            label="Tema" 
            value={theme === 'dark' ? 'Scuro' : 'Chiaro'} 
            onClick={toggleTheme} 
          />
          <MenuItem 
            icon={Bell} 
            label="Notifiche" 
            value="Attive" 
            onClick={() => showToast('In arrivo!', 'info')} 
          />
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <p className="text-xs text-[var(--text-muted)] font-semibold mb-2 mt-6">
            SUPPORTO
          </p>
          <MenuItem 
            icon={Coffee} 
            label="Supporta il Progetto" 
            onClick={() => navigate('donation')} 
          />
          <MenuItem 
            icon={Code} 
            label="Codice Sorgente" 
            onClick={() => showToast('GitHub: github.com/civictruth', 'info')} 
          />
          <MenuItem 
            icon={Info} 
            label="Chi Siamo" 
            onClick={() => showToast('Civic Truth v1.0', 'info')} 
          />
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <p className="text-xs text-[var(--text-muted)] font-semibold mb-2 mt-6">
            ACCOUNT
          </p>
          <MenuItem 
            icon={LogOut} 
            label="Esci" 
            onClick={handleLogout} 
            danger 
          />
        </div>
      </div>

      <TabBar activeTab="profile" onTabChange={(tab) => navigate(tab)} />
    </div>
  )
}
