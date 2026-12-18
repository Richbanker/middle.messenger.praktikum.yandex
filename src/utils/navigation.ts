const basePath = (
  import.meta as ImportMeta & { env: { BASE_URL: string } }
).env.BASE_URL.replace(/\/$/, '');

export function getRoutePath(pathname: string): string {
  if (basePath && pathname.startsWith(basePath)) {
    return pathname.slice(basePath.length) || '/login';
  }

  return pathname;
}

export function getBrowserPath(route: string): string {
  return `${basePath}${route}` || route;
}

export function navigateTo(route: string): void {
  window.history.pushState(null, '', getBrowserPath(route));
  window.dispatchEvent(new PopStateEvent('popstate'));
}
