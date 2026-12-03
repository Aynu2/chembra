import { useMemo, useState } from "react";
import { ExternalLink, LocateFixed, MapPin, RotateCcw } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";

const CHEMBRA = { lat: 10.9373235, lon: 75.9267695 };
function mapUrl(lat: number, lon: number) {
  const box = `${lon - 0.012},${lat - 0.008},${lon + 0.012},${lat + 0.008}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(box)}&layer=mapnik&marker=${lat},${lon}`;
}
export default function MapPage() {
  const [center, setCenter] = useState(CHEMBRA);
  const [usingLocation, setUsingLocation] = useState(false);
  const [status, setStatus] = useState("");
  const src = useMemo(() => mapUrl(center.lat, center.lon), [center]);
  function locate() {
    if (!navigator.geolocation) { setStatus("Location isn’t available in this browser."); return; }
    setStatus("Waiting for your permission…");
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      setCenter({ lat: coords.latitude, lon: coords.longitude });
      setUsingLocation(true);
      setStatus("Map centered on your location.");
    }, (cause) => setStatus(cause.code === cause.PERMISSION_DENIED
      ? "Location permission wasn’t granted. The map remains on Chembra."
      : "Couldn’t get your location. The map remains on Chembra."),
    { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 });
  }
  function reset() { setCenter(CHEMBRA); setUsingLocation(false); setStatus(""); }
  const externalMap = `https://www.openstreetmap.org/?mlat=${center.lat}&mlon=${center.lon}#map=15/${center.lat}/${center.lon}`;
  return <SiteLayout active="map" title="Live map" pageClass="map-page">
    <section className="page-heading"><div className="eyebrow"><span className="eyebrow-line" /> EXPLORE THE NEIGHBOURHOOD</div><h1>Chembra,<br /><span>on the map.</span></h1><p>Explore the locality and nearby Tirur. The marker shows an approximate locality centre, not a specific address.</p></section>
    <section className="map-card map-page-card">
      <div className="card-heading"><div><div className="section-kicker">INTERACTIVE MAP</div><h2>{usingLocation ? "Your location" : "Chembra, Tirur"}</h2></div><span className="live-tag"><span /> LIVE MAP</span></div>
      <div className="map-frame map-large"><iframe title="Interactive OpenStreetMap of Chembra, Tirur" src={src} loading="lazy" /><div className="map-location-tag"><span className="map-pin-dot"><MapPin size={13} /></span><span>{usingLocation ? "Your location" : "Chembra locality · approximate"}</span></div></div>
      <div className="map-actions"><button onClick={locate} className="location-button"><LocateFixed size={15} /> Use my location</button>{usingLocation && <button onClick={reset} className="reset-map"><RotateCcw size={14} /> Back to Chembra</button>}<a href={externalMap} target="_blank" rel="noreferrer" className="open-map">Open in OpenStreetMap <ExternalLink size={13} /></a></div>
      {status && <div className="location-status" role="status">{status}</div>}
      <div className="map-attribution">Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a></div>
    </section>
    <section className="map-info"><MapPin size={16} /><p>The map starts at Chembra, Thalakkadathur, Tirur. Your location is only requested when you choose <strong>Use my location</strong>, and is not sent to the assistant.</p></section>
  </SiteLayout>;
}
