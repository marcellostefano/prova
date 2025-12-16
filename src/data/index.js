export const TOPICS = [
  { id: 'lavoro', label: 'Lavoro', icon: 'Briefcase', color: '#F99B35', description: 'Occupazione, contratti, stipendi' },
  { id: 'ambiente', label: 'Ambiente', icon: 'Leaf', color: '#22C55E', description: 'Clima, energia, sostenibilità' },
  { id: 'sanita', label: 'Sanità', icon: 'Heart', color: '#EF4444', description: 'Ospedali, medici, prevenzione' },
  { id: 'tasse', label: 'Tasse', icon: 'Euro', color: '#F59E0B', description: 'Fisco, imposte, detrazioni' },
  { id: 'diritti', label: 'Diritti', icon: 'Scale', color: '#8B97EA', description: 'Civili, sociali, uguaglianza' },
  { id: 'istruzione', label: 'Istruzione', icon: 'GraduationCap', color: '#A78BDC', description: 'Scuola, università, ricerca' },
  { id: 'sicurezza', label: 'Sicurezza', icon: 'Shield', color: '#3B82F6', description: 'Criminalità, difesa, ordine' },
  { id: 'europa', label: 'Europa', icon: 'Globe', color: '#06B6D4', description: 'UE, politiche europee' },
  { id: 'digitale', label: 'Digitale', icon: 'Zap', color: '#EC4899', description: 'Tech, innovazione, startup' },
  { id: 'welfare', label: 'Welfare', icon: 'Users', color: '#10B981', description: 'Pensioni, sussidi, famiglia' },
]

export const PARTIES = [
  { id: 'pp', name: 'Partito Progressista', color: '#F99B35', abbr: 'PP' },
  { id: 'mc', name: 'Movimento Civico', color: '#22C55E', abbr: 'MC' },
  { id: 'an', name: 'Alleanza Nazionale', color: '#3B82F6', abbr: 'AN' },
  { id: 'ud', name: 'Unione Democratica', color: '#A78BDC', abbr: 'UD' },
  { id: 'lf', name: 'Lega del Futuro', color: '#F59E0B', abbr: 'LF' },
]

export const CANDIDATES = [
  { id: 1, name: 'Marco Bianchi', party: 'pp', photo: 'MB', coherence: 78, region: 'Lombardia', age: 52, role: 'Deputato', positions: { lavoro: 4, ambiente: 3, sanita: 4, tasse: 2, diritti: 5, istruzione: 4, sicurezza: 3, europa: 5, digitale: 4, welfare: 4 } },
  { id: 2, name: 'Laura Verdi', party: 'mc', photo: 'LV', coherence: 91, region: 'Toscana', age: 45, role: 'Senatrice', positions: { lavoro: 3, ambiente: 5, sanita: 4, tasse: 3, diritti: 5, istruzione: 5, sicurezza: 2, europa: 4, digitale: 5, welfare: 5 } },
  { id: 3, name: 'Giuseppe Rossi', party: 'an', photo: 'GR', coherence: 65, region: 'Veneto', age: 58, role: 'Deputato', positions: { lavoro: 4, ambiente: 2, sanita: 3, tasse: 5, diritti: 2, istruzione: 3, sicurezza: 5, europa: 2, digitale: 3, welfare: 3 } },
  { id: 4, name: 'Anna Neri', party: 'ud', photo: 'AN', coherence: 82, region: 'Emilia-Romagna', age: 41, role: 'Europarlamentare', positions: { lavoro: 4, ambiente: 4, sanita: 5, tasse: 3, diritti: 4, istruzione: 4, sicurezza: 3, europa: 5, digitale: 4, welfare: 4 } },
  { id: 5, name: 'Paolo Gialli', party: 'lf', photo: 'PG', coherence: 58, region: 'Piemonte', age: 49, role: 'Senatore', positions: { lavoro: 5, ambiente: 2, sanita: 3, tasse: 5, diritti: 2, istruzione: 2, sicurezza: 5, europa: 1, digitale: 3, welfare: 3 } },
  { id: 6, name: 'Sofia Russo', party: 'pp', photo: 'SR', coherence: 85, region: 'Lazio', age: 38, role: 'Deputata', positions: { lavoro: 4, ambiente: 4, sanita: 5, tasse: 2, diritti: 5, istruzione: 5, sicurezza: 2, europa: 4, digitale: 5, welfare: 5 } },
]

export const QUESTIONS = [
  { id: 1, topic: 'lavoro', text: 'Lo Stato dovrebbe garantire un salario minimo per legge?', options: ['Fortemente contrario', 'Contrario', 'Neutrale', 'Favorevole', 'Fortemente favorevole'] },
  { id: 2, topic: 'ambiente', text: 'Dovremmo eliminare gradualmente i combustibili fossili entro il 2035?', options: ['Fortemente contrario', 'Contrario', 'Neutrale', 'Favorevole', 'Fortemente favorevole'] },
  { id: 3, topic: 'sanita', text: 'La sanità pubblica dovrebbe coprire anche le cure dentistiche?', options: ['Fortemente contrario', 'Contrario', 'Neutrale', 'Favorevole', 'Fortemente favorevole'] },
  { id: 4, topic: 'tasse', text: 'Le tasse sui redditi alti dovrebbero essere aumentate?', options: ['Fortemente contrario', 'Contrario', 'Neutrale', 'Favorevole', 'Fortemente favorevole'] },
  { id: 5, topic: 'diritti', text: 'Le coppie dello stesso sesso dovrebbero poter adottare?', options: ['Fortemente contrario', 'Contrario', 'Neutrale', 'Favorevole', 'Fortemente favorevole'] },
  { id: 6, topic: 'istruzione', text: "L'università dovrebbe essere gratuita per tutti?", options: ['Fortemente contrario', 'Contrario', 'Neutrale', 'Favorevole', 'Fortemente favorevole'] },
  { id: 7, topic: 'sicurezza', text: "Le forze dell'ordine dovrebbero avere più poteri?", options: ['Fortemente contrario', 'Contrario', 'Neutrale', 'Favorevole', 'Fortemente favorevole'] },
  { id: 8, topic: 'europa', text: "L'Italia dovrebbe cedere più sovranità all'UE?", options: ['Fortemente contrario', 'Contrario', 'Neutrale', 'Favorevole', 'Fortemente favorevole'] },
  { id: 9, topic: 'digitale', text: 'Lo Stato dovrebbe regolare più strettamente i social media?', options: ['Fortemente contrario', 'Contrario', 'Neutrale', 'Favorevole', 'Fortemente favorevole'] },
  { id: 10, topic: 'welfare', text: 'Il reddito di cittadinanza dovrebbe essere mantenuto?', options: ['Fortemente contrario', 'Contrario', 'Neutrale', 'Favorevole', 'Fortemente favorevole'] },
]

export const VERIFICATIONS = [
  { id: 1, candidateId: 1, claim: 'Taglieremo le tasse del 20% in due anni', verdict: false, source: 'Analisi MEF', date: '2 ore fa' },
  { id: 2, candidateId: 2, claim: 'Abbiamo aumentato i fondi alla sanità del 15%', verdict: true, source: 'Bilancio 2024', date: '5 ore fa' },
  { id: 3, candidateId: 3, claim: 'Zero nuove tasse nella legislatura', verdict: false, source: 'Gazzetta Ufficiale', date: '1 giorno fa' },
  { id: 4, candidateId: 4, claim: "L'Italia è il paese UE con più laureati", verdict: false, source: 'Eurostat', date: '2 giorni fa' },
  { id: 5, candidateId: 5, claim: 'La criminalità è aumentata del 30%', verdict: false, source: 'ISTAT', date: '3 giorni fa' },
]

// Helper functions
export const getPartyById = (id) => PARTIES.find(p => p.id === id)
export const getCandidateById = (id) => CANDIDATES.find(c => c.id === id)
export const getTopicById = (id) => TOPICS.find(t => t.id === id)

export const calculateMatch = (userAnswers, candidate, selectedTopics) => {
  if (!userAnswers || Object.keys(userAnswers).length === 0) return 0
  
  let totalScore = 0
  let totalWeight = 0
  
  selectedTopics.forEach(topicId => {
    const question = QUESTIONS.find(q => q.topic === topicId)
    if (question && userAnswers[question.id] !== undefined) {
      const userPosition = userAnswers[question.id]
      const candidatePosition = candidate.positions[topicId]
      const diff = Math.abs(userPosition - candidatePosition)
      const score = 100 - (diff * 25)
      totalScore += score
      totalWeight += 1
    }
  })
  
  return totalWeight > 0 ? Math.round(totalScore / totalWeight) : 0
}
