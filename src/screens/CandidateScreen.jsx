import { useState } from 'react'
import { ChevronLeft, Bookmark, Share, BarChart3, Clock } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Card, Avatar, TopicIcon } from '../components/ui'
import { TOPICS, getCandidateById, getPartyById } from '../data'

export default function CandidateScreen() {
  const { goBack, params, showToast } = useApp()
  const candidate = getCandidateById(params?.id || 1)
  const party = candidate ? getPartyById(candidate.party) : null
  const [saved, setSaved] = useState(() => 
    JSON.parse(localStorage.getItem('civictruth_saved') || '[]').includes(candidate?.id)
  )
  const [activeTab, setActiveTab] = useState('positions')

  if (!candidate || !party) {
    return (
      <div 
        className="h-full flex items-center justify-center"
        style={{ background: 'var(--bg-primary)' }}
      >
        <p className="text-[var(--text-muted)]">Candidato non trovato</p>
      </div>
    )
  }

  const toggleSave = () => {
    const savedList = JSON.parse(localStorage.getItem('civictruth_saved') || '[]')
    const newList = saved 
      ? savedList.filter(id => id !== candidate.id) 
      : [...savedList, candidate.id]
    localStorage.setItem('civictruth_saved', JSON.stringify(newList))
    setSaved(!saved)
    showToast(saved ? 'Rimosso dai salvati' : 'Salvato!', 'success')
  }

  return (
    <div className="h-full flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      {/* Header */}
      <div className="px-6 py-4 flex justify-between items-center">
        <button 
          onClick={goBack}
          className="bg-transparent border-none cursor-pointer flex items-center gap-1"
          style={{ color: 'var(--text-primary)' }}
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex gap-2">
          <button 
            onClick={toggleSave}
            className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer border-none"
            style={{ 
              background: 'var(--bg-elevated)',
              color: saved ? 'var(--neeeda-orange)' : 'var(--text-muted)'
            }}
          >
            <Bookmark size={20} fill={saved ? 'currentColor' : 'none'} />
          </button>
          <button 
            onClick={() => showToast('Condivisione in arrivo!', 'info')}
            className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer border-none"
            style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
          >
            <Share size={20} />
          </button>
        </div>
      </div>

      {/* Profile */}
      <div className="px-6 pb-6 text-center animate-fade-in-up">
        <Avatar initials={candidate.photo} size={90} color={party.color} className="mx-auto" />
        <h1 className="text-2xl font-extrabold mt-4 mb-1">{candidate.name}</h1>
        <p className="text-[15px] font-semibold" style={{ color: party.color }}>
          {party.name}
        </p>
        <div className="flex justify-center gap-4 mt-3 text-[13px] text-[var(--text-muted)]">
          <span>{candidate.role}</span>
          <span>•</span>
          <span>{candidate.region}</span>
          <span>•</span>
          <span>{candidate.age} anni</span>
        </div>

        {/* Stats Row */}
        <div className="flex gap-3 mt-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <Card style={{ flex: 1, padding: '14px' }}>
            <div className="text-[11px] text-[var(--text-muted)] mb-1">COERENZA</div>
            <div 
              className="text-[22px] font-bold"
              style={{ 
                color: candidate.coherence > 75 ? 'var(--success)' : 
                       candidate.coherence > 50 ? 'var(--warning)' : 'var(--error)' 
              }}
            >
              {candidate.coherence}%
            </div>
          </Card>
          <Card style={{ flex: 1, padding: '14px' }}>
            <div className="text-[11px] text-[var(--text-muted)] mb-1">VERIFICHE</div>
            <div className="text-[22px] font-bold">24</div>
          </Card>
        </div>
      </div>

      {/* Tabs */}
      <div 
        className="flex px-6"
        style={{ borderBottom: '1px solid var(--border-default)' }}
      >
        {['positions', 'votes', 'news'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="flex-1 py-3.5 bg-transparent border-none cursor-pointer text-sm capitalize"
            style={{
              borderBottom: activeTab === tab ? '2px solid var(--neeeda-orange)' : '2px solid transparent',
              color: activeTab === tab ? 'var(--text-primary)' : 'var(--text-muted)',
              fontWeight: activeTab === tab ? '600' : '400'
            }}
          >
            {tab === 'positions' ? 'Posizioni' : tab === 'votes' ? 'Voti' : 'News'}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-5 hide-scrollbar">
        {activeTab === 'positions' && (
          <div>
            {TOPICS.slice(0, 6).map((topic, i) => {
              const position = candidate.positions[topic.id]
              return (
                <div 
                  key={topic.id}
                  className="flex items-center gap-3.5 py-3.5 animate-fade-in-up"
                  style={{ 
                    animationDelay: `${Math.min(i + 1, 5) * 0.1}s`,
                    borderBottom: '1px solid var(--border-subtle)' 
                  }}
                >
                  <TopicIcon topic={topic} size={36} />
                  <div className="flex-1">
                    <span className="text-sm font-medium">{topic.label}</span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(n => (
                      <div 
                        key={n}
                        className="w-2 h-2 rounded-full"
                        style={{ background: n <= position ? topic.color : 'var(--border-default)' }}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
        
        {activeTab === 'votes' && (
          <div className="text-center py-10 text-[var(--text-muted)]">
            <BarChart3 size={40} style={{ opacity: 0.3, marginBottom: '12px' }} />
            <p>Storico voti in arrivo</p>
          </div>
        )}
        
        {activeTab === 'news' && (
          <div className="text-center py-10 text-[var(--text-muted)]">
            <Clock size={40} style={{ opacity: 0.3, marginBottom: '12px' }} />
            <p>News in arrivo</p>
          </div>
        )}
      </div>
    </div>
  )
}
