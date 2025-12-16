export default function Avatar({ 
  initials, 
  size = 48, 
  color = '#F99B35',
  className = '',
}) {
  return (
    <div
      className={`rounded-full flex items-center justify-center text-white font-bold ${className}`}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${color}, ${color}88)`,
        fontSize: size * 0.35,
      }}
    >
      {initials}
    </div>
  )
}
