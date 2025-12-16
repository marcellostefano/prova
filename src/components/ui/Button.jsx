import { Loader2 } from 'lucide-react'

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth, 
  disabled, 
  loading, 
  onClick, 
  className = '',
  ...props 
}) {
  const baseClasses = `
    inline-flex items-center justify-center gap-2 font-semibold rounded-full border-none 
    cursor-pointer transition-all duration-200 relative overflow-hidden
    disabled:opacity-50 disabled:cursor-not-allowed
    hover:translate-y-[-2px] active:scale-[0.98]
  `

  const sizeClasses = {
    sm: 'px-[18px] py-[10px] text-[13px]',
    md: 'px-7 py-[14px] text-[15px]',
    lg: 'px-9 py-[18px] text-base',
  }

  const variantClasses = {
    primary: 'bg-gradient-brand text-black shadow-primary',
    secondary: 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-default)]',
    ghost: 'bg-transparent text-[var(--neeeda-blue)]',
    danger: 'bg-[var(--error)] text-white',
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${baseClasses}
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      style={{
        background: variant === 'primary' ? 'linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA)' : undefined,
        boxShadow: variant === 'primary' ? '0 4px 20px rgba(249, 155, 53, 0.35)' : undefined,
      }}
      {...props}
    >
      {loading ? <Loader2 className="animate-spin" size={18} /> : children}
    </button>
  )
}
