
import L from 'leaflet'
import markerIconUrl from 'leaflet/dist/images/marker-icon.png'
import markerIconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png'
import markerShadowUrl from 'leaflet/dist/images/marker-shadow.png'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'

const markerIcon = L.icon({
    iconUrl: markerIconUrl,
    iconRetinaUrl: markerIconRetinaUrl,
    shadowUrl: markerShadowUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
})

interface MapProps {
    lat: number;
    lng: number;
    city: string;
    street: string;
}

export const Map = ({lat,lng, city, street}:MapProps) => {
    return (
        <MapContainer
            center={[lat, lng]}
            zoom={4}
            scrollWheelZoom={true}
            style={{ height: 'clamp(280px, 55vh, 500px)', width: '100%' }}
        >
            <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={[lat, lng]} icon={markerIcon}>
                <Popup>
                    <strong>{city}</strong>
                    <p>{street}</p>
                </Popup>
            </Marker>
        </MapContainer>
    )
}
