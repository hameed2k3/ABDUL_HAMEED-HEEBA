"use client";
import { eventVenues } from "@/config/invitation";
export const venues = eventVenues;

export function VenueDirectory({ selected, onSelect }: { selected: number; onSelect: (index: number) => void }) {
  return <div className="venue-directory">
    {venues.map((venue, index) => <button type="button" className="venue-card" key={venue.label} onClick={() => onSelect(index)} aria-pressed={selected === index} aria-controls="venue-map" aria-label={`Show ${venue.label} at ${venue.name} on the map`}>
      <span className="venue-card-event">{venue.label}</span>
      <span className="venue-card-time">{venue.time}</span>
      <span className="venue-card-name">{venue.name}</span>
      <span className="venue-card-town">{venue.address}</span>
      <span className="venue-card-action">View map <span aria-hidden="true">↓</span></span>
    </button>)}
  </div>;
}

export function ReferenceVenueMap({ selected, onSelect }: { selected: number; onSelect: (index: number) => void }) {
  const venue = venues[selected] || venues[0];
  return <div className="venue-map-panel">
    <nav className="venue-map-tabs" aria-label="Choose a venue map">
      {venues.map((item, index) => <button type="button" key={item.label} aria-pressed={selected === index} aria-controls="selected-venue-map" onClick={() => onSelect(index)}>{item.label}</button>)}
    </nav>
    <div className="map-caption" aria-live="polite"><h3>{venue.name}</h3><p>{venue.address} · {venue.time}</p></div>
    <iframe id="selected-venue-map" key={venue.coordinates} title={`Map to ${venue.name}, ${venue.address}`} src={`https://maps.google.com/maps?q=${venue.coordinates}&z=18&output=embed`} width="520" height="300" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
    <a className="directions-link" href={venue.mapUrl} target="_blank" rel="noopener noreferrer">Directions to {venue.label} <span aria-hidden="true">↗</span></a>
  </div>;
}
