/**
 * Navigation Configuration
 *
 * DEAD CONFIG — nothing imports `navItems`/`getNavItems`. The live header and
 * footer nav, the bare-path redirects, hreflang and the language switcher all
 * come from `src/i18n/routes.ts` via `getNavRoutes()` (Gate B review,
 * 2026-12-17). Kept only so this file stops misleading anyone: edit routes.ts.
 *
 * Astro handles routing via the filesystem — this only controls nav menus.
 */

export interface NavItem {
  label: string;
  href: string;
  order: number;
}

export const navItems: NavItem[] = [
  { label: 'Blog', href: '/blog', order: 2 },
  { label: 'Skills', href: '/skills', order: 3 },
  { label: 'Services', href: '/services', order: 4 },
  { label: 'About', href: '/about', order: 5 },
  { label: 'Contact', href: '/contact', order: 6 },
];

/**
 * Get navigation items sorted by order
 */
export function getNavItems(): NavItem[] {
  return [...navItems].sort((a, b) => a.order - b.order);
}
