
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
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

            <Marker position={[lat, lng]}>
                <Popup>
                    <strong>{city}</strong>
                    <p>{street}</p>
                </Popup>
            </Marker>
        </MapContainer>
    )
}
