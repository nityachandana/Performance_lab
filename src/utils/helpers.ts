export function formatTitle(title: string) {
  return title.trim()
}

export function buildRoute(path: string) {
  return path.startsWith('/') ? path : `/${path}`
}
