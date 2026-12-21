import { useEffect, useMemo, useState } from "react";
import type { LocationCollection } from "../config/location-schema.ts";
import type { ProjectConfig } from "../config/schema.ts";
import { parseRoute } from "../core/router.ts";
import { mapUnavailableReason } from "../modules/map/basemap.ts";
import { LocationMap } from "../modules/map/LocationMap.tsx";
import { filterLocations, uniqueCategories } from "../modules/places/filter-locations.ts";
import { LocationCard } from "../modules/places/LocationCard.tsx";
import { LocationDetail } from "../modules/places/LocationDetail.tsx";

type VisitorAppProps = {
  config: ProjectConfig;
  locations: LocationCollection;
};

export function VisitorApp({ config, locations }: VisitorAppProps) {
  const [pathname, setPathname] = useState(window.location.pathname);
  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
      setNavOpen(false);
    };
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  const route = parseRoute(pathname);
  const filtered = useMemo(
    () => filterLocations(locations.locations, { query, categories }),
    [categories, locations.locations, query],
  );
  const availableCategories = uniqueCategories(locations.locations);
  const unavailable = mapUnavailableReason(config);
  const demonstration =
    config.contentStatus === "fictional" || config.contentStatus === "illustrative";
  const showDirectory =
    config.features.locationDirectory &&
    (route.name === "home" || route.name === "places");

  const selectedLocation =
    route.name === "place"
      ? locations.locations.find((location) => location.id === route.id)
      : undefined;

  function navigate(path: string) {
    window.history.pushState({}, "", path);
    setPathname(path);
    setNavOpen(false);
    if (typeof window.scrollTo === "function") {
      try {
        window.scrollTo(0, 0);
      } catch {
        // jsdom does not implement scrollTo.
      }
    }
    window.requestAnimationFrame(() => {
      document.getElementById("main")?.focus({ preventScroll: true });
      if (typeof window.scrollTo === "function") {
        try {
          window.scrollTo(0, 0);
        } catch {
          // jsdom does not implement scrollTo.
        }
      }
    });
  }

  function openLocation(id: string) {
    setSelectedId(id);
    navigate(`/places/${id}`);
  }

  const navItems = config.navigation.some((item) => item.href === "/places")
    ? config.navigation
    : [...config.navigation, { id: "places", label: "Places", href: "/places" }];

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="app-shell">
        <header className="site-header">
          <p className="muted">Legend & Layer Core</p>
          <h1>{config.project.name}</h1>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={navOpen}
            aria-controls="primary-nav"
            onClick={() => {
              setNavOpen((open) => !open);
            }}
          >
            Menu
          </button>
          <nav aria-label="Primary">
            <ul
              id="primary-nav"
              className={navOpen ? "nav-list open" : "nav-list"}
            >
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={
                      pathname === item.href ||
                      (item.href === "/places" && route.name === "place")
                        ? "page"
                        : undefined
                    }
                    onClick={(event) => {
                      if (item.href.startsWith("/")) {
                        event.preventDefault();
                        navigate(item.href);
                      }
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <main id="main" tabIndex={-1}>
          {demonstration ? (
            <p className="banner" role="status">
              Demonstration content is {config.contentStatus}. This is not a real
              client deployment, place, or event.
            </p>
          ) : null}

          {route.name === "place" ? (
            selectedLocation ? (
              <LocationDetail location={selectedLocation} onNavigate={navigate} />
            ) : (
              <section className="card">
                <h2>Place not found</h2>
                <p>
                  No location matches this address.{" "}
                  <a
                    href="/places"
                    onClick={(event) => {
                      event.preventDefault();
                      navigate("/places");
                    }}
                  >
                    Return to the place list
                  </a>
                  .
                </p>
              </section>
            )
          ) : null}

          {route.name === "section" || route.name === "not-found" ? (
            <section className="card">
              <h2>Section unavailable</h2>
              <p>
                This address is not part of the current visitor experience. Use
                Places to find locations.
              </p>
              <p>
                <a
                  href="/places"
                  onClick={(event) => {
                    event.preventDefault();
                    navigate("/places");
                  }}
                >
                  Go to places
                </a>
              </p>
            </section>
          ) : null}

          {showDirectory ? (
            <>
              <section className="card" aria-labelledby="find-heading">
                <h2 id="find-heading">Find a place</h2>
                <p>{config.project.description}</p>
                {config.features.search ? (
                  <p>
                    <label htmlFor="place-search">Search places</label>
                    <input
                      id="place-search"
                      type="search"
                      value={query}
                      onChange={(event) => {
                        setQuery(event.target.value);
                      }}
                    />
                  </p>
                ) : null}
                {config.features.categoryFilters ? (
                  <fieldset>
                    <legend>Categories</legend>
                    {availableCategories.map((category) => (
                      <label key={category} className="filter-option">
                        <input
                          type="checkbox"
                          checked={categories.includes(category)}
                          onChange={(event) => {
                            setCategories((current) =>
                              event.target.checked
                                ? [...current, category]
                                : current.filter((value) => value !== category),
                            );
                          }}
                        />
                        {category}
                      </label>
                    ))}
                  </fieldset>
                ) : null}
              </section>

              {unavailable ? (
                <p className="banner" role="status">
                  {unavailable}
                </p>
              ) : (
                <LocationMap
                  config={config}
                  locations={filtered}
                  selectedId={selectedId}
                  onSelect={openLocation}
                />
              )}

              <section aria-labelledby="list-heading">
                <h2 id="list-heading">Location list</h2>
                <p className="muted">
                  {filtered.length} place{filtered.length === 1 ? "" : "s"} shown.
                  This list is the non-map way to find places.
                </p>
                {filtered.length === 0 ? (
                  <p>No places match the current search or filters.</p>
                ) : (
                  <div className="location-list">
                    {filtered.map((location) => (
                      <LocationCard
                        key={location.id}
                        location={location}
                        selected={selectedId === location.id}
                        onSelect={openLocation}
                      />
                    ))}
                  </div>
                )}
              </section>
            </>
          ) : null}

          {!config.features.locationDirectory &&
          (route.name === "home" || route.name === "places") ? (
            <section className="card">
              <h2>Location directory unavailable</h2>
              <p>The location directory is turned off for this project.</p>
            </section>
          ) : null}
        </main>
      </div>
    </>
  );
}
