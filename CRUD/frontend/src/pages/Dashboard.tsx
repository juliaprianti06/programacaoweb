import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "../styles/mapa.css";
import "leaflet/dist/leaflet.css";
import { api } from "../services/api";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function DashboardMap() {
  const [cidades, setCidades] = useState<any[]>([]);

  useEffect(() => {
  api.get("/cidades")
    .then(({ data }) => setCidades(Array.isArray(data) ? data : []));
}, []);

  return (
    <div className="dashboard">
      <p>Cadastre cidades para preencher o mapa</p>
      <div className="mapa-container">
        <MapContainer
          center={[20, 0]}
          zoom={2}
          minZoom={2}
          worldCopyJump={false}
          scrollWheelZoom={true}
          style={{ height: "500px", width: "100%", borderRadius: "20px" }}
        >
          <TileLayer
            attribution='&copy; CartoDB'
            url="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png"
          />
          {cidades.map((cidade) =>
            cidade.latitude && cidade.longitude ? (
              <Marker
                key={cidade.id}
                position={[parseFloat(cidade.latitude), parseFloat(cidade.longitude)]}
              >
                <Popup>
                  <strong>{cidade.nome}</strong><br />
                  {cidade.pais_nome}<br />
                  Pop: {cidade.populacao?.toLocaleString()}
                </Popup>
              </Marker>
            ) : null
          )}
        </MapContainer>
      </div>
    </div>
  );
}

export default DashboardMap;