import { useState, useMemo } from 'react'
import { Target, ArrowRight, ChevronRight } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Button, Card, Avatar, TabBar, ProgressRing, TopicIcon } from '../components/ui'
import { CANDIDATES, QUESTIONS, TOPICS, getPartyById, calculateMatch } from '../data'

export default function MatchScreen() {
  const { navigate, selectedTopics } = useApp()
  const [started, setStarted] = useState(false)
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)

  const questions = useMemo(() => {
    const topics = selectedTopics?.length > 0 ? selectedTopics : TOPICS.slice(0, 5).map(t => t.id)
    return QUESTIONS.filter(q => topics.includes(q.topic))
  }, [selectedTopics])

  const handleAnswer = (value) => {
    const newAnswers = { ...answers, [questions[currentQ].id]: value }
    setAnswers(newAnswers)
    
    if (currentQ < questions.length - 1) {
      setTimeout(() => setCurrentQ(currentQ + 1), 300)
    } else {
      localStorage.setItem('civictruth_answers', JSON.stringify(newAnswers))
      setShowResults(true)
    }
  }

  const results = useMemo(() => {
    if (!showResults) return []
    const topics = selectedTopics?.length > 0 ? selectedTopics : TOPICS.slice(0, 5).map(t => t.id)
    return CANDIDATES.map(c => ({
      ...c,
      party: getPartyById(c.party),
      match: calculateMatch(answers, c, topics),
    })).sort((a, b) => b.match - a.match)
  }, [showResults, answers, selectedTopics])

  // Results Screen
  if (showResults) {
    return (
      <div className="h-full flex flex-col" style={{ background: 'var(--bg-primary)' }}>
        <div className="px-6 py-5 border-b" style={{ borderColor: 'var(--border-default)' }}>
          <h1 className="text-2xl font-bold">I Tuoi Risultati</h1>
          <p className="text-[var(--text-secondary)] text-sm mt-1">
            Basati sulle tue {questions.length} risposte
          </p>
        </div>
        
        <div className="flex-1 overflow-y-auto px-6 py-5 pb-[100px] hide-scrollbar">
          {results.map((c, i) => (
            <Card 
              key={c.id} 
              onClick={() => navigate('candidate', { id: c.id })}
              className="mb-4 animate-fade-in-up"
              style={{ 
                animationDelay: `${Math.min(i + 1, 5) * 0.1}s`,
                padding: '20px',
                border: i === 0 ? '2px solid var(--neeeda-orange)' : '1px solid var(--border-default)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {i === 0 && (
                <div 
                  className="absolute top-3 right-3 px-2.5 py-1 rounded-xl text-[11px] font-semibold"
                  style={{ background: 'linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA)', color: '#000' }}
                >
                  MIGLIOR MATCH
                </div>
              )}
              <div className="flex gap-4 items-center">
                <ProgressRing progress={c.match} size={70} />
                <div className="flex-1">
                  <h3 className="text-[17px] font-bold mb-1">{c.name}</h3>
                  <p className="text-sm font-medium mb-2" style={{ color: c.party.color }}>
                    {c.party.name}
                  </p>
                  <div className="flex gap-3 text-xs text-[var(--text-muted)]">
                    <span>{c.role}</span>
                    <span>•</span>
                    <span>{c.region}</span>
                  </div>
                </div>
                <ChevronRight size={24} color="var(--text-muted)" />
              </div>
            </Card>
          ))}
          
          <Button 
            onClick={() => { 
              setStarted(false)
              setCurrentQ(0)
              setAnswers({})
              setShowResults(false)
            }} 
            variant="secondary" 
            fullWidth 
            className="mt-4"
          >
            Rifai il Quiz
          </Button>
        </div>
        
        <TabBar activeTab="match" onTabChange={(tab) => navigate(tab)} />
      </div>
    )
  }

  // Start Screen
  if (!started) {
    return (
      <div className="h-full flex flex-col" style={{ background: 'var(--bg-primary)' }}>
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div 
            className="w-[100px] h-[100px] rounded-[28px] flex items-center justify-center mb-7 animate-scale-in"
            style={{ 
              background: 'linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA)',
              boxShadow: '0 12px 40px rgba(249,155,53,0.3)'
            }}
          >
            <Target size={50} color="#000" />
          </div>
          
          <h1 className="text-[28px] font-extrabold mb-3 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Match Politico
          </h1>
          <p 
            className="text-[var(--text-secondary)] text-[15px] max-w-[300px] leading-relaxed mb-8 animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            Rispondi a {questions.length} domande sui temi che ti stanno a cuore e scopri quali candidati la pensano come te.
          </p>
          
          <div 
            className="flex gap-6 mb-10 animate-fade-in-up"
            style={{ animationDelay: '0.3s' }}
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-[var(--neeeda-orange)]">{questions.length}</div>
              <div className="text-xs text-[var(--text-muted)]">Domande</div>
            </div>
            <div className="w-px" style={{ background: 'var(--border-default)' }} />
            <div className="text-center">
              <div className="text-2xl font-bold text-[var(--neeeda-pink)]">~3</div>
              <div className="text-xs text-[var(--text-muted)]">Minuti</div>
            </div>
            <div className="w-px" style={{ background: 'var(--border-default)' }} />
            <div className="text-center">
              <div className="text-2xl font-bold text-[var(--neeeda-blue)]">{CANDIDATES.length}</div>
              <div className="text-xs text-[var(--text-muted)]">Candidati</div>
            </div>
          </div>
          
          <Button 
            onClick={() => setStarted(true)} 
            size="lg"
            className="animate-fade-in-up"
            style={{ animationDelay: '0.4s' }}
          >
            Inizia il Quiz <ArrowRight size={18} />
          </Button>
        </div>
        
        <TabBar activeTab="match" onTabChange={(tab) => navigate(tab)} />
      </div>
    )
  }

  // Quiz Screen
  const q = questions[currentQ]
  const topic = TOPICS.find(t => t.id === q.topic)

  return (
    <div className="h-full flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      {/* Progress */}
      <div className="px-6 py-5">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[13px] text-[var(--text-muted)]">
            Domanda {currentQ + 1} di {questions.length}
          </span>
          <div className="flex items-center gap-1.5">
            <TopicIcon topic={topic} size={24} selected />
            <span className="text-[13px] font-medium" style={{ color: topic.color }}>
              {topic.label}
            </span>
          </div>
        </div>
        <div className="h-1 rounded-sm" style={{ background: 'var(--border-default)' }}>
          <div 
            className="h-full rounded-sm transition-all duration-500"
            style={{ 
              width: `${((currentQ + 1) / questions.length) * 100}%`,
              background: 'linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA)'
            }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 px-6 py-5 flex flex-col">
        <h2 
          key={currentQ}
          className="text-[22px] font-bold leading-snug mb-8 animate-fade-in-up"
        >
          {q.text}
        </h2>
        
        <div className="flex-1 flex flex-col gap-3">
          {q.options.map((opt, i) => {
            const isSelected = answers[q.id] === i + 1
            return (
              <button
                key={i}
                onClick={() => handleAnswer(i + 1)}
                className="p-[18px] rounded-[14px] text-left text-[15px] cursor-pointer transition-all animate-fade-in-up"
                style={{
                  animationDelay: `${(i + 1) * 0.1}s`,
                  background: isSelected ? 'linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA)' : 'var(--bg-card)',
                  border: `2px solid ${isSelected ? 'transparent' : 'var(--border-default)'}`,
                  color: isSelected ? '#000' : 'var(--text-primary)',
                  fontWeight: isSelected ? '600' : '400',
                }}
              >
                {opt}
              </button>
            )
          })}
        </div>
      </div>
      
      <TabBar activeTab="match" onTabChange={(tab) => navigate(tab)} />
    </div>
  )
}
