import { useState, useMemo } from 'react'
import { Sun, Moon, Bell, Target, ChevronRight, CheckCircle, X, Bookmark } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Button, Card, Avatar, TabBar } from '../components/ui'
import { CANDIDATES, VERIFICATIONS, getPartyById, getCandidateById } from '../data'

export default function HomeScreen() {
  const { navigate, theme, toggleTheme, user, showToast } = useApp()
  const [savedCandidates, setSavedCandidates] = useState(() => 
    JSON.parse(localStorage.getItem('civictruth_saved') || '[]')
  )

  const topCandidates = useMemo(() => {
    return CANDIDATES.slice(0, 3).map(c => ({
      ...c,
      party: getPartyById(c.party),
      match: Math.floor(70 + Math.random() * 25),
    }))
  }, [])

  const recentVerifications = VERIFICATIONS.slice(0, 3)

  const toggleSave = (id) => {
    const newSaved = savedCandidates.includes(id) 
      ? savedCandidates.filter(s => s !== id) 
      : [...savedCandidates, id]
    setSavedCandidates(newSaved)
    localStorage.setItem('civictruth_saved', JSON.stringify(newSaved))
    showToast(newSaved.includes(id) ? 'Salvato!' : 'Rimosso', 'success')
  }

  return (
    <div className="h-full flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      {/* Header */}
      <div className="px-6 py-5 flex justify-between items-center">
        <div>
          <p className="text-[var(--text-muted)] text-[13px] mb-0.5">
            Ciao, {user?.name || 'Cittadino'} 👋
          </p>
          <h1 className="text-[22px] font-bold">Scopri chi ti rappresenta</h1>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={toggleTheme}
            className="w-[42px] h-[42px] rounded-xl flex items-center justify-center cursor-pointer"
            style={{ 
              background: 'var(--bg-elevated)', 
              border: '1px solid var(--border-default)',
              color: 'var(--text-primary)'
            }}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button 
            onClick={() => navigate('profile')}
            className="w-[42px] h-[42px] rounded-xl flex items-center justify-center cursor-pointer relative"
            style={{ 
              background: 'var(--bg-elevated)', 
              border: '1px solid var(--border-default)',
              color: 'var(--text-primary)'
            }}
          >
            <Bell size={18} />
            <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[var(--neeeda-orange)]" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 pb-[100px] hide-scrollbar">
        {/* Match CTA */}
        <Card 
          onClick={() => navigate('match')} 
          className="mb-6 cursor-pointer animate-fade-in-up"
          style={{ 
            background: 'linear-gradient(135deg, rgba(249,155,53,0.12), rgba(252,103,178,0.08), rgba(139,151,234,0.06))',
            border: '1px solid rgba(249,155,53,0.25)'
          }}
        >
          <div className="flex items-center gap-4">
            <div 
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: 'linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA)' }}
            >
              <Target size={28} color="#000" />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold mb-1">Trova il tuo Match</h3>
              <p className="text-[13px] text-[var(--text-secondary)]">
                Rispondi a 10 domande e scopri chi la pensa come te
              </p>
            </div>
            <ChevronRight size={24} color="var(--neeeda-orange)" />
          </div>
        </Card>

        {/* Top Candidates */}
        <div className="mb-7 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Top Candidati</h2>
            <button 
              onClick={() => navigate('search')}
              className="bg-transparent border-none text-[var(--neeeda-blue)] text-sm font-medium cursor-pointer"
            >
              Vedi tutti
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mr-6 pr-6 hide-scrollbar">
            {topCandidates.map((c) => (
              <Card 
                key={c.id} 
                onClick={() => navigate('candidate', { id: c.id })} 
                style={{ minWidth: '160px', padding: '16px', position: 'relative' }}
              >
                <button 
                  onClick={(e) => { e.stopPropagation(); toggleSave(c.id); }}
                  className="absolute top-3 right-3 bg-transparent border-none cursor-pointer"
                  style={{ color: savedCandidates.includes(c.id) ? 'var(--neeeda-orange)' : 'var(--text-muted)' }}
                >
                  <Bookmark size={18} fill={savedCandidates.includes(c.id) ? 'currentColor' : 'none'} />
                </button>
                <Avatar initials={c.photo} size={52} color={c.party.color} />
                <h4 className="text-sm font-semibold mt-3">{c.name}</h4>
                <p className="text-xs font-medium" style={{ color: c.party.color }}>{c.party.abbr}</p>
                <div className="flex items-center gap-1.5 mt-2.5">
                  <div className="flex-1 h-1 rounded-sm" style={{ background: 'var(--border-default)' }}>
                    <div 
                      className="h-full rounded-sm"
                      style={{ width: `${c.match}%`, background: 'linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA)' }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-[var(--neeeda-orange)]">{c.match}%</span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Verifications */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Verifiche Recenti</h2>
            <button className="bg-transparent border-none text-[var(--neeeda-blue)] text-sm font-medium cursor-pointer">
              Vedi tutte
            </button>
          </div>
          {recentVerifications.map((v) => {
            const candidate = getCandidateById(v.candidateId)
            const party = getPartyById(candidate.party)
            return (
              <Card key={v.id} style={{ marginBottom: '12px', padding: '16px' }}>
                <div className="flex gap-3">
                  <Avatar initials={candidate.photo} size={42} color={party.color} />
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1.5">
                      <div>
                        <h4 className="text-sm font-semibold">{candidate.name}</h4>
                        <p className="text-xs text-[var(--text-muted)]">{party.name}</p>
                      </div>
                      <span className="text-[11px] text-[var(--text-muted)]">{v.date}</span>
                    </div>
                    <p className="text-[13px] text-[var(--text-secondary)] mb-2.5 italic">"{v.claim}"</p>
                    <div className="flex items-center gap-2">
                      <div 
                        className="flex items-center gap-1 px-2.5 py-1 rounded-full"
                        style={{ background: v.verdict ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)' }}
                      >
                        {v.verdict ? (
                          <CheckCircle size={14} color="#22C55E" />
                        ) : (
                          <X size={14} color="#EF4444" />
                        )}
                        <span 
                          className="text-xs font-semibold"
                          style={{ color: v.verdict ? '#22C55E' : '#EF4444' }}
                        >
                          {v.verdict ? 'VERO' : 'FALSO'}
                        </span>
                      </div>
                      <span className="text-[11px] text-[var(--text-muted)]">Fonte: {v.source}</span>
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      <TabBar activeTab="home" onTabChange={(tab) => navigate(tab)} />
    </div>
  )
}
