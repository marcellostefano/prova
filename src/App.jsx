import { AppProvider, useApp } from './context/AppContext'
import { Toast } from './components/ui'
import {
  SplashScreen,
  Onboarding1,
  Onboarding2,
  Onboarding3,
  LoginScreen,
  HomeScreen,
  SearchScreen,
  MatchScreen,
  ProfileScreen,
  CandidateScreen,
  DonationScreen,
} from './screens'
import { RegisterScreen, TopicSelectionScreen } from './screens/RegisterScreen'

const screens = {
  splash: SplashScreen,
  onboarding1: Onboarding1,
  onboarding2: Onboarding2,
  onboarding3: Onboarding3,
  login: LoginScreen,
  register: RegisterScreen,
  'topic-selection': TopicSelectionScreen,
  home: HomeScreen,
  search: SearchScreen,
  match: MatchScreen,
  profile: ProfileScreen,
  candidate: CandidateScreen,
  donation: DonationScreen,
}

function AppContent() {
  const { currentScreen, toast, hideToast } = useApp()
  const Screen = screens[currentScreen] || HomeScreen

  return (
    <div 
      className="max-w-[430px] mx-auto h-screen relative overflow-hidden"
      style={{ 
        background: 'var(--bg-primary)',
        boxShadow: '0 0 80px rgba(0,0,0,0.4)'
      }}
    >
      <Screen />
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={hideToast} 
        />
      )}
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
