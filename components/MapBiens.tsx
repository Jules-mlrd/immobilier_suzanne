"use client"
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"
import { useEffect, useState } from "react"

// Fix default icon issue for leaflet in React
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  shadowSize: [41, 41],
})

type Bien = {
  id: number
  title: string
  coordinates: { lat: number; lng: number }
  location: string
}

export default function MapBiens() {
  const [biens, setBiens] = useState<Bien[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/biens")
      .then(res => res.json())
      .then(data => {
        setBiens(data)
        setLoading(false)
      })
  }, [])

  // Fix for leaflet CSS in Next.js (SSR)
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("leaflet/dist/leaflet.css")
    }
  }, [])

  return (
    <div style={{ width: "100%", height: "350px", borderRadius: "1rem", overflow: "hidden", marginBottom: 32 }}>
      {loading ? (
        <div className="flex items-center justify-center h-full text-gray-500">Chargement de la carte...</div>
      ) : (
        <MapContainer
          center={[43.6045, 1.4442]} // Toulouse centre
          zoom={11}
          style={{ width: "100%", height: "100%" }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {biens.map((bien) => (
            <Marker key={bien.id} position={[bien.coordinates.lat, bien.coordinates.lng]} icon={icon}>
              <Popup>
                <strong>{bien.title}</strong>
                <br />
                {bien.location}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      )}
    </div>
  )
} 