import { useEffect, useRef, useState } from 'react'
import { useMap } from 'react-leaflet'

const NAIROBI_AREAS = [
  'Westlands', 'Kilimani', 'Lavington', 'Karen', 'Runda',
  'Kasarani', 'Ruaka', 'Kahawa West', 'South B', 'South C',
  'Pangani', 'Eastleigh', 'Githurai', 'Roysambu', 'Zimmerman',
  'Buruburu', 'Donholm', 'Umoja', 'Embakasi', 'Langata',
  'Ngong Road', 'Upper Hill', 'CBD', 'Parklands', 'Muthaiga',
]

function FlyToLocation({ target }) {
  const map = useMap()

  useEffect(() => {
    if (target) {
      map.flyTo([target.lat, target.lng], 14, { duration: 1.2 })
    }
  }, [map, target])

  return null
}

export default function SearchBar({ onLocationChange }) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [loading, setLoading] = useState(false)
  const [target, setTarget] = useState(null)
  const debounceRef = useRef(null)

  const handleInput = (e) => {
    const val = e.target.value
    setQuery(val)

    if (!val.trim()) {
      setSuggestions([])
      return
    }

    const local = NAIROBI_AREAS
      .filter((a) => a.toLowerCase().startsWith(val.toLowerCase()))
      .slice(0, 4)
      .map((a) => ({ display: `${a}, Nairobi`, local: true, name: a }))

    setSuggestions(local)

    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(async () => {
      if (val.length < 3) return
      setLoading(true)
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(`${val}, Nairobi, Kenya`)}&format=json&limit=4`,
        )
        const data = await res.json()
        const remote = data.map((r) => ({
          display: r.display_name.split(',').slice(0, 3).join(','),
          lat: parseFloat(r.lat),
          lng: parseFloat(r.lon),
          local: false,
        }))

        setSuggestions((prev) => {
          const merged = [...prev]
          remote.forEach((r) => {
            if (!merged.find((m) => m.display === r.display)) {
              merged.push(r)
            }
          })
          return merged.slice(0, 5)
        })
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }, 400)
  }

  const handleSelect = async (suggestion) => {
    setQuery(suggestion.display)
    setSuggestions([])

    if (!suggestion.local) {
      setTarget({ lat: suggestion.lat, lng: suggestion.lng })
      onLocationChange?.({ lat: suggestion.lat, lng: suggestion.lng })
      return
    }

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(`${suggestion.display}, Kenya`)}&format=json&limit=1`,
      )
      const data = await res.json()
      if (data.length > 0) {
        const loc = { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) }
        setTarget(loc)
        onLocationChange?.(loc)
      }
    } catch (err) {
      console.error(err)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && suggestions.length > 0) {
      handleSelect(suggestions[0])
    }
    if (e.key === 'Escape') setSuggestions([])
  }

  return (
    <>
      {target && <FlyToLocation target={target} />}

      <div style={{
        position: 'absolute',
        top: '12px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        width: '320px',
        maxWidth: '90vw',
        fontFamily: 'sans-serif',
      }}>
        {/* Input */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          background: 'white',
          borderRadius: suggestions.length > 0 ? '12px 12px 0 0' : '12px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
          padding: '10px 14px',
          gap: '10px',
          border: '1px solid #eee',
          borderBottom: suggestions.length > 0 ? '1px solid #f0f0f0' : '1px solid #eee',
        }}>
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" style={{ flexShrink: 0 }}>
            <circle cx="9" cy="9" r="6" stroke="#888" strokeWidth="1.5" />
            <path d="M14 14l3.5 3.5" stroke="#888" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            value={query}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Search area e.g. Westlands..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              fontSize: '13px',
              color: '#333',
              background: 'transparent',
            }}
          />
          {loading && (
            <div style={{
              width: '14px',
              height: '14px',
              border: '2px solid #eee',
              borderTop: '2px solid #185FA5',
              borderRadius: '50%',
              animation: 'spin 0.7s linear infinite',
              flexShrink: 0,
            }} />
          )}
          {query && (
            <button
              onClick={() => {
                setQuery('')
                setSuggestions([])
              }}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#aaa', fontSize: '16px', lineHeight: 1, padding: 0 }}
              type="button"
            >
              ✕
            </button>
          )}
        </div>

        {/* Suggestions dropdown */}
        {suggestions.length > 0 && (
          <div style={{
            background: 'white',
            borderRadius: '0 0 12px 12px',
            boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
            border: '1px solid #eee',
            borderTop: 'none',
            overflow: 'hidden',
          }}>
            {suggestions.map((s, i) => (
              <div
                key={s.display}
                onClick={() => handleSelect(s)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 14px',
                  cursor: 'pointer',
                  fontSize: '13px',
                  color: '#333',
                  borderBottom: i < suggestions.length - 1 ? '1px solid #f5f5f5' : 'none',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#f7f9fc'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'white'
                }}
              >
                <svg width="12" height="14" viewBox="0 0 12 16" fill="none" style={{ flexShrink: 0 }}>
                  <path d="M6 0C3.24 0 1 2.24 1 5c0 3.75 5 11 5 11s5-7.25 5-11c0-2.76-2.24-5-5-5z" fill="#185FA5" opacity="0.7" />
                </svg>
                <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {s.display}
                </span>
                {s.local && (
                  <span style={{ fontSize: '10px', color: '#aaa', flexShrink: 0 }}>Popular</span>
                )}
              </div>
            ))}
          </div>
        )}
        <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
      </div>
    </>
  )
}
