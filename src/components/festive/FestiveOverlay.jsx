import React from 'react';
import { useLocation } from 'react-router-dom';
import {
  ACTIVE_FESTIVE_THEME,
  FESTIVE_THEMES,
  isFestiveRouteMatch,
} from '../../config/festiveTheme';
import WinterChristmasOverlay from './WinterChristmasOverlay';

/**
 * Maps registered theme IDs in `FESTIVE_THEMES` to their overlay components.
 * Add future theme components here (e.g., `'diwali': DiwaliOverlay`).
 */
const THEME_COMPONENTS = {
  'winter-christmas': WinterChristmasOverlay,
};

export default function FestiveOverlay() {
  const { pathname } = useLocation();

  if (!ACTIVE_FESTIVE_THEME || ACTIVE_FESTIVE_THEME === 'none') {
    return null;
  }

  const activeTheme = FESTIVE_THEMES[ACTIVE_FESTIVE_THEME];
  if (!activeTheme || !isFestiveRouteMatch(pathname, activeTheme.routes)) {
    return null;
  }

  const ThemeComponent = THEME_COMPONENTS[activeTheme.id];
  if (!ThemeComponent) {
    return null;
  }

  return <ThemeComponent />;
}
