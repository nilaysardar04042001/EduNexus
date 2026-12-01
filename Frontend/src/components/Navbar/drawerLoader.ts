export function loadNavbarMobileDrawer() {
  return import('./NavbarMobileDrawer')
}

export function prefetchNavbarMobileDrawer(): void {
  void loadNavbarMobileDrawer()
}
