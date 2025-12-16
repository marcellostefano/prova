export default function Card({ 
  children, 
  onClick, 
  className = '',
  style = {},
  ...props 
}) {
  return (
    <div
      onClick={onClick}
      className={`
        rounded-2xl transition-all duration-200
        ${onClick ? 'cursor-pointer hover:translate-y-[-2px] hover:shadow-[var(--shadow-md)]' : ''}
        ${className}
      `}
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-default)',
        padding: '20px',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  )
}
