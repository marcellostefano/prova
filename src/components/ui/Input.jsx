import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export default function Input({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  placeholder, 
  icon: Icon, 
  error, 
  disabled,
  className = '',
  ...props 
}) {
  const [focused, setFocused] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const inputType = type === 'password' && showPassword ? 'text' : type

  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label className="block mb-2 text-sm font-medium text-[var(--text-secondary)]">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div 
            className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200"
            style={{ color: focused ? 'var(--neeeda-purple)' : 'var(--text-muted)' }}
          >
            <Icon size={18} />
          </div>
        )}
        <input
          type={inputType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full outline-none transition-all duration-200"
          style={{
            padding: Icon ? '16px 48px 16px 48px' : '16px',
            paddingRight: type === 'password' ? '48px' : '16px',
            background: 'var(--bg-input)',
            border: `2px solid ${error ? 'var(--error)' : focused ? 'var(--neeeda-purple)' : 'var(--border-default)'}`,
            borderRadius: '12px',
            color: 'var(--text-primary)',
            fontSize: '15px',
          }}
          {...props}
        />
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer p-1"
            style={{ color: 'var(--text-muted)' }}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && (
        <p className="mt-1.5 text-[13px] text-[var(--error)]">{error}</p>
      )}
    </div>
  )
}
