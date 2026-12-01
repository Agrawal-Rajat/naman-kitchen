/**
 * Central Festive Theme Configuration
 *
 * Controls which seasonal/festive overlay is active across the site.
 * Set `ACTIVE_FESTIVE_THEME` to `"none"` to disable all festive overlays,
 * or to a key registered in `FESTIVE_THEMES` (e.g. `"winter-christmas"`).
 *
 * Adding a new theme:
 * 1. Register its metadata (`id`, `label`, `routes`) in `FESTIVE_THEMES`.
 * 2. Create the corresponding overlay component in `src/components/festive/`.
 * 3. Map its `id` in `THEME_COMPONENTS` inside `src/components/festive/FestiveOverlay.jsx`.
 */

export const ACTIVE_FESTIVE_THEME = 'winter-christmas';

/**
 * Registry of available festive themes.
 * - `id`: Unique identifier matching the key in `THEME_COMPONENTS`.
 * - `label`: Human-readable theme name.
 * - `routes`: Array of route paths where the theme applies (use `["*"]` for all pages,
 *   or specific paths such as `["/", "/projects"]`).
 */
export const FESTIVE_THEMES = {
  'winter-christmas': {
    id: 'winter-christmas',
    label: 'Winter Snow & Christmas',
    routes: ['*'],
  },
  // Example future themes:
  // 'diwali': {
  //   id: 'diwali',
  //   label: 'Diwali Warm Glow',
  //   routes: ['*'],
  // },
  // 'new-year': {
  //   id: 'new-year',
  //   label: 'New Year Celebration',
  //   routes: ['/'],
  // },
  // 'holi': {
  //   id: 'holi',
  //   label: 'Holi Color Splash',
  //   routes: ['*'],
  // },
};

/**
 * Checks whether the current pathname matches a theme's configured routes.
 * Supports `"*"` wildcard for all routes as well as exact path matching.
 *
 * @param {string} pathname - Current router pathname.
 * @param {string[]} routes - Configured route patterns for the theme.
 * @returns {boolean}
 */
export function isFestiveRouteMatch(pathname, routes = []) {
  if (!Array.isArray(routes) || routes.length === 0) {
    return false;
  }

  if (routes.includes('*')) {
    return true;
  }

  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return routes.some((route) => {
    const normalizedRoute = route === '/' ? '/' : route.replace(/\/+$/, '');
    return normalizedPath === normalizedRoute;
  });
}
