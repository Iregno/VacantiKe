import 'leaflet/dist/leaflet.css'
import { useState, useEffect, useCallback } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import ListingCard from './ListingCard'
import FilterBar from './FilterBar'
import AddListing from './AddListing'
import SearchBar from './SearchBar'
import { useFavourites } from '../hooks/useFavourites'
import { hasSupabaseConfig, supabase } from '../lib/supabase'

const NAIROBI_CENTER = [-1.2921, 36.8219]

const createPriceIcon = (price, isFavourited) =>
  L.divIcon({
    className: '',
    html: `<div style="
      background: ${isFavourited ? '#D85A30' : '#185FA5'};
      color: white;
      padding: 4px 8px;
      border-radius: 12px;
      font-size: 11px;
      font-weight: 600;
      border: 2px solid white;
      white-space: nowrap;
      box-shadow: 0 1px 4px rgba(0,0,0,0.3);
    ">${(price / 1000).toFixed(0)}k</div>`,
    iconAnchor: [20, 10],
  })

export default function MapView() {
  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState({ maxPrice: 999999, rooms: 0 })
  const [showForm, setShowForm] = useState(false)
  const { favourites, toggleFavourite } = useFavourites()

  const fetchListings = useCallback(async () => {
    if (!hasSupabaseConfig) {
      setError('Missing Supabase environment variables in this deployment.')
      setLoading(false)
      return
    }

    try {
      const { data, error } = await supabase
        .from('listings')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setListings(data ?? [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timeoutId = window.setTimeout(fetchListings, 0)
    return () => window.clearTimeout(timeoutId)
  }, [fetchListings])

  const filteredListings = listings.filter((l) => {
    const priceOk = l.price <= filters.maxPrice
    const roomsOk =
      filters.rooms === 0 ||
      (filters.rooms === 3 ? l.rooms >= 3 : l.rooms === filters.rooms)

    return priceOk && roomsOk
  })

  if (loading) return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      flexDirection: 'column',
      gap: '12px',
      fontFamily: 'sans-serif',
    }}>
      <div style={{
        width: '32px',
        height: '32px',
        border: '3px solid #eee',
        borderTop: '3px solid #185FA5',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
      }} />
      <p style={{ color: '#888', fontSize: '14px' }}>Loading listings...</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )

  if (error) return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      flexDirection: 'column',
      gap: '12px',
      fontFamily: 'sans-serif',
    }}>
      <p style={{ color: '#c0392b', fontSize: '14px' }}>Error: {error}</p>
      <p style={{ color: '#888', fontSize: '12px' }}>Check Vercel environment variables and your Supabase connection</p>
    </div>
  )

  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
      <FilterBar filters={filters} onFilterChange={setFilters} />

      {/* Post listing button */}
      <button
        onClick={() => setShowForm(true)}
        style={{
          position: 'absolute',
          top: '72px',
          right: '16px',
          zIndex: 1000,
          background: 'linear-gradient(135deg,#1a6fdb,#0a52b0)',
          color: 'white',
          border: 'none',
          borderRadius: '100px',
          padding: '10px 18px',
          fontSize: '13px',
          fontWeight: '600',
          cursor: 'pointer',
          boxShadow: '0 4px 16px rgba(26,111,219,0.4)',
          fontFamily: '-apple-system, sans-serif',
          letterSpacing: '-0.1px',
          backdropFilter: 'blur(10px)',
        }}
        type="button"
      >
        + Post listing
      </button>

      {/* Add listing modal */}
      {showForm && (
        <AddListing
          onClose={() => setShowForm(false)}
          onSuccess={() => {
            setShowForm(false)
            fetchListings()
          }}
        />
      )}

      {/* Listing count badge */}
      <div style={{
        position: 'absolute',
        bottom: '32px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        background: 'rgba(28,28,30,0.78)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '100px',
        padding: '8px 18px',
        fontSize: '12px',
        fontWeight: '500',
        color: 'rgba(255,255,255,0.9)',
        fontFamily: '-apple-system, sans-serif',
        boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
        whiteSpace: 'nowrap',
        letterSpacing: '-0.1px',
      }}>
        {filteredListings.length} {filteredListings.length === 1 ? 'listing' : 'listings'} in this area
      </div>

      <MapContainer
        center={NAIROBI_CENTER}
        zoom={12}
        style={{ width: '100%', height: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <SearchBar />

        {filteredListings.map((listing) => (
          <Marker
            key={listing.id}
            position={[listing.lat, listing.lng]}
            icon={createPriceIcon(listing.price, favourites.includes(listing.id))}
          >
            <Popup minWidth={240} maxWidth={260}>
              <ListingCard
                listing={listing}
                isFavourited={favourites.includes(listing.id)}
                onToggleFavourite={() => toggleFavourite(listing.id)}
              />
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
