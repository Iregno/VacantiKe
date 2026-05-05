import { useState, useEffect } from 'react'

export function useFavourites() {
  const [favourites, setFavourites] = useState(() => {
    const saved = localStorage.getItem('vacanti_favourites')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('vacanti_favourites', JSON.stringify(favourites))
  }, [favourites])

  const toggleFavourite = (id) => {
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id],
    )
  }

  return { favourites, toggleFavourite }
}
