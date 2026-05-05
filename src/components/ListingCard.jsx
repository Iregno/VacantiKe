export default function ListingCard({ listing, isFavourited, onToggleFavourite }) {
  const whatsappLink = `https://wa.me/${listing.contact}?text=${encodeURIComponent(
    `Hi, I saw your listing for ${listing.title} in ${listing.location} on VacantiKe. Is it still available?`,
  )}`

  return (
    <div className="ios-pop" style={{
      width: '252px',
      fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif',
      WebkitFontSmoothing: 'antialiased',
    }}>
      {/* Top row */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '10px',
      }}>
        <div style={{ flex: 1 }}>
          <p style={{
            margin: 0,
            fontWeight: '600',
            fontSize: '15px',
            color: '#1c1c1e',
            letterSpacing: '-0.2px',
          }}>{listing.title}</p>
          <p style={{
            margin: '2px 0 0',
            fontSize: '12px',
            color: '#8e8e93',
            fontWeight: '400',
          }}>
            📍 {listing.location}, Nairobi
          </p>
        </div>
        <button
          onClick={onToggleFavourite}
          style={{
            background: isFavourited
              ? 'linear-gradient(135deg,#ff6b6b,#ee5a24)'
              : 'rgba(120,120,128,0.12)',
            border: 'none',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            cursor: 'pointer',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            marginLeft: '8px',
            transition: 'all 0.2s cubic-bezier(0.34,1.56,0.64,1)',
            boxShadow: isFavourited ? '0 2px 8px rgba(238,90,36,0.35)' : 'none',
          }}
          type="button"
        >
          {isFavourited ? '♥' : '♡'}
        </button>
      </div>

      {/* Price */}
      <div style={{
        background: 'linear-gradient(135deg,#1a6fdb,#0a52b0)',
        borderRadius: '10px',
        padding: '10px 14px',
        marginBottom: '10px',
        display: 'flex',
        alignItems: 'baseline',
        gap: '4px',
      }}>
        <span style={{ fontSize: '20px', fontWeight: '700', color: '#fff', letterSpacing: '-0.5px' }}>
          KES {listing.price.toLocaleString()}
        </span>
        <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', fontWeight: '400' }}>/mo</span>
      </div>

      {/* Stats row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '6px',
        marginBottom: '10px',
      }}>
        {[
          { value: listing.rooms, label: listing.rooms === 1 ? 'Bed' : 'Beds', icon: '🛏' },
          { value: listing.bathrooms, label: listing.bathrooms === 1 ? 'Bath' : 'Baths', icon: '🚿' },
          { value: listing.available ? 'Open' : 'Taken', label: 'Status', icon: listing.available ? '✅' : '❌' },
        ].map((s) => (
          <div key={s.label} style={{
            background: 'rgba(120,120,128,0.08)',
            borderRadius: '10px',
            padding: '8px 6px',
            textAlign: 'center',
          }}>
            <p style={{ margin: 0, fontSize: '16px', marginBottom: '1px' }}>{s.icon}</p>
            <p style={{ margin: 0, fontSize: '13px', fontWeight: '600', color: '#1c1c1e' }}>{s.value}</p>
            <p style={{ margin: 0, fontSize: '10px', color: '#8e8e93', fontWeight: '400' }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Features */}
      {listing.features?.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '12px' }}>
          {listing.features.map((f) => (
            <span key={f} style={{
              fontSize: '11px',
              fontWeight: '500',
              padding: '3px 9px',
              background: 'rgba(26,111,219,0.08)',
              color: '#1a6fdb',
              borderRadius: '100px',
              border: '1px solid rgba(26,111,219,0.15)',
            }}>{f}</span>
          ))}
        </div>
      )}

      {/* WhatsApp CTA */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          background: 'linear-gradient(135deg,#25D366,#128C7E)',
          color: '#fff',
          padding: '11px',
          borderRadius: '12px',
          fontSize: '13px',
          fontWeight: '600',
          textDecoration: 'none',
          boxShadow: '0 3px 12px rgba(37,211,102,0.35)',
          letterSpacing: '-0.1px',
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.864L.054 23.454a.75.75 0 00.92.92l5.569-1.48A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-1.93 0-3.744-.527-5.29-1.443l-.362-.214-3.807 1.012 1.012-3.807-.215-.363A9.712 9.712 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
        </svg>
        Contact Agent
      </a>
    </div>
  )
}
