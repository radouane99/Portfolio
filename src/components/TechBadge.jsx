import { memo } from 'react'

const TechBadge = ({ name, imageUrl, darkMode }) => {
  if (!name) return null

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-300 hover:scale-105 ${
        darkMode
          ? 'bg-violet-500/10 border-violet-500/30 text-violet-300'
          : 'bg-violet-50 border-violet-200 text-violet-700'
      }`}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={name}
          className="w-4 h-4 object-contain rounded-sm"
          onError={(e) => {
            e.target.style.display = 'none'
          }}
        />
      ) : (
        <span className="w-4 h-4 flex items-center justify-center text-[9px] font-bold rounded bg-current/10">
          {name.charAt(0).toUpperCase()}
        </span>
      )}
      <span className="truncate max-w-[120px]">{name}</span>
    </span>
  )
}

export default memo(TechBadge)


