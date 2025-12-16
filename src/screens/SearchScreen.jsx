import { useState, useMemo } from 'react'
import { Search, Target, CheckCircle, Bookmark } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Card, Avatar, TabBar } from '../components/ui'
import { CANDIDATES, PARTIES, getPartyById } from '../data'

export default function SearchScreen() {
  const { navigate, showToast } = useApp()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [savedCandidates, setSavedCandidates] = useState(() => 
    JSON.parse(localStorage.getItem('civictruth_saved') || '[]')
  )

  const filteredCandidates = useMemo(() => {
    let results = CANDIDATES.map(c => ({ 
      ...c, 
      party: getPartyById(c.party), 
      match: Math.floor(60 + Math.random() * 35) 
    }))
    
    if (query) {
      results = results.filter(c => 
        c.name.toLowerCase().includes(query.toLowerCase()) || 
        c.party.name.toLowerCase().includes(query.toLowerCase())
      )
    }
    
    if (filter !== 'all') {
      results = results.filter(c => c.party.id === filter)
    }
    
    return results.sort((a, b) => b.match - a.match)
  }, [query, filter])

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
      <div className="px-6 pt-5">
        <h1 className="text-2xl font-bold mb-5 animate-fade-in-up">Cerca Candidati</h1>
        
        {/* Search Input */}
        <div className="relative mb-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <Search 
            size={18} 
            className="absolute left-4 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--text-muted)' }}
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nome candidato o partito..."
            className="w-full py-3.5 pl-12 pr-4 rounded-xl outline-none"
            style={{ 
              background: 'var(--bg-input)', 
              border: '1px solid var(--border-default)',
              color: 'var(--text-primary)',
              fontSize: '15px'
            }}
          />
        </div>

        {/* Filter Chips */}
        <div 
          className="flex gap-2 overflow-x-auto pb-4 hide-scrollbar animate-fade-in-up" 
          style={{ animationDelay: '0.2s' }}
        >
          <button 
            onClick={() => setFilter('all')}
            className="px-4 py-2 rounded-full border-none text-[13px] font-medium cursor-pointer whitespace-nowrap transition-all"
            style={{ 
              background: filter === 'all' ? 'linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA)' : 'var(--bg-elevated)',
              color: filter === 'all' ? '#000' : 'var(--text-primary)'
            }}
          >
            Tutti
          </button>
          {PARTIES.map(p => (
            <button 
              key={p.id}
              onClick={() => setFilter(p.id)}
              className="px-4 py-2 rounded-full border-none text-[13px] font-medium cursor-pointer whitespace-nowrap transition-all"
              style={{ 
                background: filter === p.id ? p.color : 'var(--bg-elevated)',
                color: filter === p.id ? '#FFF' : 'var(--text-primary)'
              }}
            >
              {p.abbr}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="flex-1 overflow-y-auto px-6 pb-[100px] hide-scrollbar">
        <p className="text-[13px] text-[var(--text-muted)] mb-4">
          {filteredCandidates.length} risultati
        </p>
        
        {filteredCandidates.map((c, i) => (
          <Card 
            key={c.id} 
            onClick={() => navigate('candidate', { id: c.id })}
            className="mb-3 animate-fade-in-up"
            style={{ animationDelay: `${Math.min(i + 1, 5) * 0.1}s`, padding: '16px' }}
          >
            <div className="flex gap-3.5 items-center">
              <Avatar initials={c.photo} size={54} color={c.party.color} />
              <div className="flex-1">
                <h3 className="text-[15px] font-semibold mb-0.5">{c.name}</h3>
                <p className="text-[13px] font-medium" style={{ color: c.party.color }}>
                  {c.party.name}
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center gap-1">
                    <Target size={14} color="var(--neeeda-orange)" />
                    <span className="text-[13px] font-semibold text-[var(--neeeda-orange)]">
                      {c.match}% match
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle 
                      size={14} 
                      color={c.coherence > 75 ? 'var(--success)' : c.coherence > 50 ? 'var(--warning)' : 'var(--error)'} 
                    />
                    <span className="text-xs text-[var(--text-muted)]">
                      {c.coherence}% coerenza
                    </span>
                  </div>
                </div>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); toggleSave(c.id); }}
                className="bg-transparent border-none cursor-pointer p-2"
                style={{ color: savedCandidates.includes(c.id) ? 'var(--neeeda-orange)' : 'var(--text-muted)' }}
              >
                <Bookmark size={20} fill={savedCandidates.includes(c.id) ? 'currentColor' : 'none'} />
              </button>
            </div>
          </Card>
        ))}
      </div>

      <TabBar activeTab="search" onTabChange={(tab) => navigate(tab)} />
    </div>
  )
}
