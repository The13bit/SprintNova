/**
 * Page Route Utilities
 * Converts page routes to table names and vice versa
 */

/**
 * Convert page route name to table name
 * Examples:
 *   addWinners -> winners
 *   addEventTypes -> event_types
 *   addMainEventOrganizers -> main_event_organizers
 */
export function routeToTableName(routeName) {
  // Remove 'add' prefix
  let name = routeName.startsWith('add') ? routeName.slice(3) : routeName;

  // Convert camelCase to snake_case
  name = name.replace(/([A-Z])/g, (letter) => `_${letter.toLowerCase()}`);

  // Remove leading underscore if present
  if (name.startsWith('_')) {
    name = name.slice(1);
  }

  return name;
}

/**
 * Get table name from current URL pathname
 * Assumes pathname like: /addWinners, /addEventTypes, etc.
 */
export function getTableNameFromPathname(pathname) {
  // Extract the route segment from pathname
  const segments = pathname.split('/').filter((s) => s && s.startsWith('add'));
  if (segments.length === 0) {
    return null;
  }

  return routeToTableName(segments[0]);
}
