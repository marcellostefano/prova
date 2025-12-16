import { Home, Search, Target, User } from 'lucide-react'

const tabs = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'search', icon: Search, label: 'Cerca' },
  { id: 'match', icon: Target, label: 'Match' },
  { id: 'profile', icon: User, label: 'Profilo' },
]

export default function TabBar({ activeTab, onTabChange }) {
  return (
    <div
      className="absolute bottom-0 left-0 right-0 h-20 flex items-center justify-around pb-4"
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-default)',
      }}
    >
      {tabs.map(tab => {
        const isActive = activeTab === tab.id
        const Icon = tab.icon
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="flex flex-col items-center gap-1 bg-transparent border-none cursor-pointer px-4 py-2 transition-all duration-200"
          >
            <div
              className="px-5 py-2 rounded-[20px] transition-all duration-300"
              style={{
                background: isActive 
                  ? 'linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA)' 
                  : 'transparent',
              }}
            >
              <Icon 
                size={22} 
                color={isActive ? '#000000' : 'var(--text-muted)'} 
              />
            </div>
            <span
              className="text-[11px]"
              style={{
                fontWeight: isActive ? '600' : '400',
                color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              {tab.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
