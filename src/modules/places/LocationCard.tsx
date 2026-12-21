import type { LocationRecord } from "../../config/location-schema.ts";
import { locationPath } from "./filter-locations.ts";

type LocationCardProps = {
  location: LocationRecord;
  selected: boolean;
  onSelect: (id: string) => void;
};

export function LocationCard({ location, selected, onSelect }: LocationCardProps) {
  return (
    <article className={selected ? "location-card selected" : "location-card"}>
      <h3>
        <a
          href={locationPath(location.id)}
          onClick={(event) => {
            event.preventDefault();
            onSelect(location.id);
          }}
        >
          {location.name}
        </a>
      </h3>
      <p className="muted">{location.category}</p>
      <p>{location.description}</p>
      {location.geometryStatus === "unlocated" ? (
        <p className="muted">No verified coordinates are supplied for this place.</p>
      ) : null}
    </article>
  );
}
