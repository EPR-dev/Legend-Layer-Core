export type AppRoute =
  | { name: "home" }
  | { name: "places" }
  | { name: "place"; id: string }
  | { name: "section"; path: string }
  | { name: "not-found" };

export function parseRoute(pathname: string): AppRoute {
  if (pathname === "/" || pathname === "") {
    return { name: "home" };
  }
  if (pathname === "/places" || pathname === "/places/") {
    return { name: "places" };
  }
  const match = /^\/places\/([a-z][a-z0-9-]{1,63})\/?$/.exec(pathname);
  if (match?.[1]) {
    return { name: "place", id: match[1] };
  }
  if (/^\/[a-z0-9-]+\/?$/.test(pathname)) {
    return { name: "section", path: pathname.replace(/\/$/, "") };
  }
  return { name: "not-found" };
}
