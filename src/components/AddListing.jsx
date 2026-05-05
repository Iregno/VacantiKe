import { useState } from 'react'
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { hasSupabaseConfig, supabase } from '../lib/supabase'

const NAIROBI_CENTER = [-1.2921, 36.8219]

const pinIcon = L.divIcon({
  className: '',
  html: `<div style="
    background:#185FA5;
    width:16px;height:16px;
    border-radius:50%;
    border:3px solid white;
    box-shadow:0 2px 6px rgba(0,0,0,0.3);
  "></div>`,
  iconAnchor: [8, 8],
})

function LocationPicker({ onLocationSelect }) {
  useMapEvents({
    click(e) {
      onLocationSelect(e.latlng)
    },
  })
  return null
}

const FEATURE_OPTIONS = [
  'Parking', 'WiFi ready', 'Water 24hr', 'Security',
  'Gym', 'Garden', 'Pool', 'Furnished', 'DSTV',
]

export default function AddListing({ onClose, onSuccess }) {
  const [form, setForm] = useState({
    title: '',
    location: '',
    price: '',
    rooms: '1',
    bathrooms: '1',
    contact: '',
    features: [],
  })
  const [pin, setPin] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const toggleFeature = (feature) => {
    setForm((prev) => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter((f) => f !== feature)
        : [...prev.features, feature],
    }))
  }

  const handleSubmit = async () => {
    setError(null)

    if (!form.title || !form.location || !form.price || !form.contact) {
      setError('Please fill in all required fields.')
      return
    }
    if (!pin) {
      setError('Please tap the map to set the listing location.')
      return
    }
    if (!hasSupabaseConfig) {
      setError('Missing Supabase environment variables in this deployment.')
      return
    }

    setLoading(true)
    try {
      const { error } = await supabase.from('listings').insert({
        title: form.title,
        location: form.location,
        price: parseInt(form.price),
        rooms: parseInt(form.rooms),
        bathrooms: parseInt(form.bathrooms),
        contact: form.contact,
        features: form.features,
        available: true,
        lat: pin.lat,
        lng: pin.lng,
      })

      if (error) throw error
      onSuccess()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 2000,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px',
      fontFamily: 'sans-serif',
    }}>
      <div style={{
        background: 'white',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '560px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 24px 16px',
          borderBottom: '1px solid #f0f0f0',
          position: 'sticky',
          top: 0,
          background: 'white',
          borderRadius: '16px 16px 0 0',
          zIndex: 1,
        }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: '600', margin: 0 }}>Post a listing</h2>
            <p style={{ fontSize: '12px', color: '#888', margin: '2px 0 0' }}>Fill in the details below</p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: '#f2f2f2',
              border: 'none',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              cursor: 'pointer',
              fontSize: '16px',
              color: '#555',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            type="button"
          >
            ✕
          </button>
        </div>

        {/* Form body */}
        <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Title */}
          <div>
            <label style={labelStyle}>Title <span style={{ color: '#E53E3E' }}>*</span></label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. 2 Bedroom Apartment"
              style={inputStyle}
            />
          </div>

          {/* Location */}
          <div>
            <label style={labelStyle}>Area / Neighbourhood <span style={{ color: '#E53E3E' }}>*</span></label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="e.g. Westlands"
              style={inputStyle}
            />
          </div>

          {/* Price */}
          <div>
            <label style={labelStyle}>Monthly Rent (KES) <span style={{ color: '#E53E3E' }}>*</span></label>
            <input
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              placeholder="e.g. 18000"
              style={inputStyle}
            />
          </div>

          {/* Rooms + Bathrooms */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>Bedrooms</label>
              <select name="rooms" value={form.rooms} onChange={handleChange} style={inputStyle}>
                <option value="1">1 (Bedsitter/Studio)</option>
                <option value="2">2 Bedrooms</option>
                <option value="3">3 Bedrooms</option>
                <option value="4">4+ Bedrooms</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Bathrooms</label>
              <select name="bathrooms" value={form.bathrooms} onChange={handleChange} style={inputStyle}>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3+</option>
              </select>
            </div>
          </div>

          {/* Contact */}
          <div>
            <label style={labelStyle}>WhatsApp Number <span style={{ color: '#E53E3E' }}>*</span></label>
            <input
              name="contact"
              value={form.contact}
              onChange={handleChange}
              placeholder="e.g. 254712345678"
              style={inputStyle}
            />
            <p style={{ fontSize: '11px', color: '#888', marginTop: '4px' }}>
              Include country code — no spaces or dashes
            </p>
          </div>

          {/* Features */}
          <div>
            <label style={labelStyle}>Features</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {FEATURE_OPTIONS.map((f) => (
                <button
                  key={f}
                  onClick={() => toggleFeature(f)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '20px',
                    border: `1px solid ${form.features.includes(f) ? '#185FA5' : '#e0e0e0'}`,
                    background: form.features.includes(f) ? '#185FA5' : 'white',
                    color: form.features.includes(f) ? 'white' : '#555',
                    fontSize: '12px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                  type="button"
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Map picker */}
          <div>
            <label style={labelStyle}>
              Pin Location on Map <span style={{ color: '#E53E3E' }}>*</span>
            </label>
            <p style={{ fontSize: '11px', color: '#888', marginBottom: '8px' }}>
              Tap anywhere on the map to drop a pin on the exact location
            </p>
            <div style={{ height: '200px', borderRadius: '10px', overflow: 'hidden', border: '1px solid #e0e0e0' }}>
              <MapContainer
                center={NAIROBI_CENTER}
                zoom={11}
                style={{ width: '100%', height: '100%' }}
              >
                <TileLayer
                  attribution='&copy; OpenStreetMap'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <LocationPicker onLocationSelect={setPin} />
                {pin && <Marker position={pin} icon={pinIcon} />}
              </MapContainer>
            </div>
            {pin && (
              <p style={{ fontSize: '11px', color: '#185FA5', marginTop: '6px' }}>
                📍 Pin set at {pin.lat.toFixed(4)}, {pin.lng.toFixed(4)}
              </p>
            )}
          </div>

          {/* Error */}
          {error && (
            <div style={{
              background: '#FFF5F5',
              border: '1px solid #FEB2B2',
              borderRadius: '8px',
              padding: '10px 14px',
              fontSize: '13px',
              color: '#C53030',
            }}>
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px',
              background: loading ? '#93b8d8' : '#185FA5',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '15px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background 0.2s',
              marginBottom: '8px',
            }}
            type="button"
          >
            {loading ? 'Posting...' : 'Post listing'}
          </button>
        </div>
      </div>
    </div>
  )
}

const labelStyle = {
  display: 'block',
  fontSize: '13px',
  fontWeight: '500',
  color: '#333',
  marginBottom: '6px',
}

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  border: '1px solid #e0e0e0',
  borderRadius: '8px',
  fontSize: '14px',
  color: '#333',
  outline: 'none',
  background: '#fafafa',
}
