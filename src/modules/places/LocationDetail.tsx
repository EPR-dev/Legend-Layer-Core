import type { LocationRecord } from "../../config/location-schema.ts";

type LocationDetailProps = {
  location: LocationRecord;
  favourite?: boolean;
  onNavigate: (path: string) => void;
  onToggleFavourite?: (id: string) => void;
};

function accessLabel(value: "yes" | "no" | "unknown" | undefined): string {
  if (value === "yes") {
    return "Yes";
  }
  if (value === "no") {
    return "No";
  }
  return "Unknown";
}

export function LocationDetail({
  location,
  favourite = false,
  onNavigate,
  onToggleFavourite,
}: LocationDetailProps) {
  return (
    <article className="card">
      <p>
        <a
          href="/places"
          onClick={(event) => {
            event.preventDefault();
            onNavigate("/places");
          }}
        >
          Back to places
        </a>
      </p>
      <h2>{location.name}</h2>
      <p className="banner" role="status">
        This place is {location.contentStatus}. It is not a real client listing.
      </p>
      <p className="detail-description">{location.description}</p>
      {onToggleFavourite ? (
        <p>
          <button
            type="button"
            aria-pressed={favourite}
            onClick={() => {
              onToggleFavourite(location.id);
            }}
          >
            {favourite ? "Remove favourite" : "Save favourite"}
          </button>
        </p>
      ) : null}
      <p className="muted">Stable QR path: /places/{location.id}</p>
      <dl className="detail-list">
        <div>
          <dt>Category</dt>
          <dd>{location.category}</dd>
        </div>
        <div>
          <dt>Coordinates</dt>
          <dd>
            {location.coordinates
              ? `${location.coordinates.latitude}, ${location.coordinates.longitude}`
              : "Not supplied"}
          </dd>
        </div>
        {location.address ? (
          <div>
            <dt>Address</dt>
            <dd>{location.address}</dd>
          </div>
        ) : null}
        {location.openingHours ? (
          <div>
            <dt>Opening hours</dt>
            <dd>{location.openingHours}</dd>
          </div>
        ) : null}
        {location.website ? (
          <div>
            <dt>Website</dt>
            <dd>
              <a href={location.website}>{location.website}</a>
            </dd>
          </div>
        ) : null}
        {location.bookingUrl ? (
          <div>
            <dt>Booking</dt>
            <dd>
              <a href={location.bookingUrl}>{location.bookingUrl}</a>
            </dd>
          </div>
        ) : null}
        <div>
          <dt>Wheelchair access</dt>
          <dd>{accessLabel(location.accessibility?.wheelchairAccess)}</dd>
        </div>
        <div>
          <dt>Accessible parking</dt>
          <dd>{accessLabel(location.accessibility?.accessibleParking)}</dd>
        </div>
        <div>
          <dt>Accessible toilets</dt>
          <dd>{accessLabel(location.accessibility?.accessibleToilets)}</dd>
        </div>
        {location.interpretiveContent ? (
          <div>
            <dt>Interpretation</dt>
            <dd>{location.interpretiveContent}</dd>
          </div>
        ) : null}
        <div>
          <dt>Last updated</dt>
          <dd>{location.lastUpdated}</dd>
        </div>
      </dl>
    </article>
  );
}
