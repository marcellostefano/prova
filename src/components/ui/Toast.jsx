import { useEffect } from 'react'
import { CheckCircle, AlertCircle, Info } from 'lucide-react'

export default function Toast({ message, type = 'info', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  const configs = {
    success: { bg: '#22C55E20', border: '#22C55E', Icon: CheckCircle },
    error: { bg: '#EF444420', border: '#EF4444', Icon: AlertCircle },
    info: { bg: '#3B82F620', border: '#3B82F6', Icon: Info },
  }

  const { bg, border, Icon } = configs[type]

  return (
    <div
      className="fixed bottom-[100px] left-1/2 -translate-x-1/2 flex items-center gap-2.5 rounded-xl px-5 py-3 z-[1000] animate-fade-in-up backdrop-blur-[10px]"
      style={{
        background: bg,
        border: `1px solid ${border}`,
      }}
    >
      <Icon size={18} color={border} />
      <span className="text-[var(--text-primary)] text-sm font-medium">{message}</span>
    </div>
  )
}
