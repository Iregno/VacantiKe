import { useState } from 'react'
import '../styles/ios.css'

const PRICE_OPTIONS = [
  { label: 'Any price', value: 999999 },
  { label: 'Under 10k', value: 10000 },
  { label: 'Under 20k', value: 20000 },
  { label: 'Under 35k', value: 35000 },
  { label: 'Under 50k', value: 50000 },
  { label: 'Under 75k', value: 75000 },
  { label: 'Under 100k', value: 100000 },
  { label: 'Under 150k', value: 150000 },
  { label: 'Under 200k', value: 200000 },
]

export default function FilterBar({ filters, onFilterChange }) {
  const [priceOpen, setPriceOpen] = useState(false)
  const selectedPrice =
    PRICE_OPTIONS.find((option) => option.value === filters.maxPrice) ?? PRICE_OPTIONS[0]

  return (
    <div style={{
      position: 'absolute',
      top: '68px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 1000,
      display: 'flex',
      gap: '6px',
      padding: '6px 8px',
      borderRadius: '100px',
      background: 'rgba(255,255,255,0.72)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      border: '1px solid rgba(255,255,255,0.6)',
      boxShadow: '0 4px 24px rgba(0,0,0,0.10), 0 1px 2px rgba(0,0,0,0.06)',
      flexWrap: 'nowrap',
      maxWidth: '92vw',
      overflow: 'visible',
    }}>
      {/* Price dropdown */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setPriceOpen((open) => !open)}
          style={{
            border: 'none',
            borderRadius: '100px',
            padding: '7px 12px 7px 14px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            outline: 'none',
            background: priceOpen ? 'rgba(26,111,219,0.12)' : 'rgba(120,120,128,0.12)',
            color: '#1c1c1e',
            fontFamily: '-apple-system, sans-serif',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            whiteSpace: 'nowrap',
            transition: 'all 0.2s cubic-bezier(0.34,1.56,0.64,1)',
          }}
          type="button"
        >
          {selectedPrice.label}
          <span style={{
            border: 'solid #666',
            borderWidth: '0 1.5px 1.5px 0',
            display: 'inline-block',
            padding: '3px',
            transform: priceOpen ? 'rotate(-135deg)' : 'rotate(45deg)',
            transition: 'transform 0.2s ease',
            marginTop: priceOpen ? '3px' : '-3px',
          }} />
        </button>

        {priceOpen && (
          <div className="ios-pop" style={{
            position: 'absolute',
            top: '42px',
            left: 0,
            minWidth: '158px',
            padding: '6px',
            borderRadius: '18px',
            background: 'rgba(255,255,255,0.86)',
            backdropFilter: 'blur(24px) saturate(180%)',
            WebkitBackdropFilter: 'blur(24px) saturate(180%)',
            border: '1px solid rgba(255,255,255,0.72)',
            boxShadow: '0 12px 34px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.08)',
            overflow: 'hidden',
          }}>
            {PRICE_OPTIONS.map((option) => {
              const active = option.value === filters.maxPrice
              return (
                <button
                  key={option.value}
                  onClick={() => {
                    onFilterChange({ ...filters, maxPrice: option.value })
                    setPriceOpen(false)
                  }}
                  style={{
                    width: '100%',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '9px 11px',
                    background: active ? 'linear-gradient(135deg, #1a6fdb, #0a52b0)' : 'transparent',
                    color: active ? '#fff' : '#2c2c2e',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: active ? '600' : '500',
                    fontFamily: '-apple-system, sans-serif',
                    textAlign: 'left',
                    transition: 'background 0.15s ease, color 0.15s ease',
                  }}
                  type="button"
                >
                  {option.label}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Separator */}
      <div style={{ width: '1px', background: 'rgba(0,0,0,0.08)', margin: '4px 0' }} />

      {/* Room pills */}
      {[
        { label: 'Any', value: 0 },
        { label: 'Bedsitter', value: 1 },
        { label: '2 beds', value: 2 },
        { label: '3+ beds', value: 3 },
      ].map((opt) => {
        const active = filters.rooms === opt.value
        return (
          <button
            key={opt.value}
            onClick={() => onFilterChange({ ...filters, rooms: opt.value })}
            style={{
              border: 'none',
              borderRadius: '100px',
              padding: '7px 14px',
              fontSize: '13px',
              fontWeight: active ? '600' : '400',
              cursor: 'pointer',
              background: active
                ? 'linear-gradient(135deg, #1a6fdb, #0a52b0)'
                : 'transparent',
              color: active ? '#fff' : '#3a3a3c',
              fontFamily: '-apple-system, sans-serif',
              transition: 'all 0.2s cubic-bezier(0.34,1.56,0.64,1)',
              boxShadow: active ? '0 2px 8px rgba(26,111,219,0.35)' : 'none',
              whiteSpace: 'nowrap',
              transform: active ? 'scale(1.04)' : 'scale(1)',
            }}
            type="button"
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
