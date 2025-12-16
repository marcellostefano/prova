import * as LucideIcons from 'lucide-react'

export default function TopicIcon({ 
  topic, 
  size = 40, 
  selected = false,
  className = '',
}) {
  const Icon = LucideIcons[topic.icon] || LucideIcons.Target

  return (
    <div
      className={`rounded-xl flex items-center justify-center transition-all duration-200 ${className}`}
      style={{
        width: size,
        height: size,
        background: selected ? topic.color : `${topic.color}20`,
      }}
    >
      <Icon 
        size={size * 0.5} 
        color={selected ? '#FFFFFF' : topic.color} 
      />
    </div>
  )
}
