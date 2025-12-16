# Civic Truth - La Bussola Elettorale Oggettiva

App di fact-checking politico per confrontare candidati, verificare dichiarazioni e votare informato.

## 🚀 Quick Start

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev

# Build per produzione
npm run build
```

## 📁 Struttura Progetto

```
civic-truth/
├── src/
│   ├── components/
│   │   ├── ui/              # Componenti UI riutilizzabili
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Avatar.jsx
│   │   │   ├── ProgressRing.jsx
│   │   │   ├── Toast.jsx
│   │   │   ├── TabBar.jsx
│   │   │   └── TopicIcon.jsx
│   │   └── illustrations/   # Illustrazioni animate
│   │       ├── CompassIcon.jsx
│   │       ├── LoadingSpinner.jsx
│   │       ├── DrowningIllustration.jsx
│   │       ├── ClarityIllustration.jsx
│   │       └── TrustIllustration.jsx
│   ├── screens/             # Schermate dell'app
│   │   ├── SplashScreen.jsx
│   │   ├── OnboardingScreens.jsx
│   │   ├── LoginScreen.jsx
│   │   ├── RegisterScreen.jsx
│   │   └── HomeScreen.jsx
│   ├── context/
│   │   └── AppContext.jsx   # State management
│   ├── data/
│   │   └── index.js         # Dati mock (candidati, partiti, etc.)
│   ├── styles/
│   │   └── index.css        # Tailwind + CSS custom
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Design System - Neeeda v4.0

### Colori Brand
- **Orange**: `#F99B35` - CTA primarie, energia
- **Pink**: `#FC67B2` - Accenti secondari
- **Blue**: `#8B97EA` - Link, elementi interattivi
- **Purple**: `#A78BDC` - Focus states

### Gradient
```css
/* Da sinistra a destra - Orange sempre a sinistra */
background: linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA);
```

### Componenti
- **Buttons**: Sempre pill (border-radius: 9999px), testo nero su gradient
- **Cards**: border-radius 16px
- **Inputs**: border-radius 12px, focus border #A78BDC

## 📱 Schermate

1. **Splash** - Logo animato + loading
2. **Onboarding** (3 step) - Illustrazioni animate
3. **Login/Register** - Form con validazione
4. **Topic Selection** - Selezione 3-5 temi
5. **Home** - Dashboard con candidati e verifiche
6. **Search** - Ricerca candidati con filtri
7. **Match** - Quiz per calcolo compatibilità
8. **Profile** - Impostazioni utente
9. **Candidate Detail** - Dettaglio candidato
10. **Donation** - Supporta il progetto

## 🛠 Tecnologie

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **LocalStorage** - Persistenza dati

## 📝 Note

- L'app usa localStorage per salvare: utente, temi selezionati, candidati salvati, risposte quiz
- Il tema Dark/Light è persistente
- Le schermate Search, Match, Profile sono placeholder da completare

## 🎯 TODO

- [ ] Completare SearchScreen con filtri funzionanti
- [ ] Implementare MatchScreen con quiz completo
- [ ] Aggiungere ProfileScreen con tutte le impostazioni
- [ ] Integrare API backend per dati reali
- [ ] Aggiungere autenticazione reale
- [ ] Implementare push notifications

---

**Civic Truth** - Trasparenza totale, codice aperto, dati verificabili.
