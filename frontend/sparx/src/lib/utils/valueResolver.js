/**
 * Value Resolver Utility
 * Resolves FK IDs to their display values
 */

import { getTableConfig } from '@/lib/schema/tableConfig';

/**
 * Resolve a single value using FK configuration
 * Takes an ID and returns the display value from related data
 */
export function resolveValue(value, fkConfig, relatedData) {
  if (!value || !fkConfig) {
    return value;
  }

  const relatedTable = fkConfig.table;
  const idColumn = fkConfig.idColumn;
  const displayColumns = Array.isArray(fkConfig.displayColumn)
    ? fkConfig.displayColumn
    : [fkConfig.displayColumn];

  if (!relatedData[relatedTable]) {
    return value;
  }

  const record = relatedData[relatedTable].find((r) => r[idColumn] === value);

  if (!record) {
    return `${value} (not found)`;
  }

  // Build display string from multiple columns if needed
  const displayValues = displayColumns
    .map((col) => {
      if (col === 'id') {
        return record.id;
      }
      return record[col];
    })
    .filter((v) => v !== null && v !== undefined);

  return displayValues.join(' - ');
}

/**
 * Resolve all FK values in a record
 * Returns a new object with resolved values
 */
export function resolveRecord(record, tableName, relatedData) {
  const config = getTableConfig(tableName);
  if (!config) {
    return record;
  }

  const resolved = { ...record };

  config.columns.forEach((column) => {
    if (column.fk && record[column.name]) {
      resolved[column.name] = resolveValue(record[column.name], column.fk, relatedData);
    }
  });

  return resolved;
}

/**
 * Resolve all records in a collection
 */
export function resolveRecords(records, tableName, relatedData) {
  return records.map((record) => resolveRecord(record, tableName, relatedData));
}

/**
 * Get formatted display value for main events
 * Special handling to show year and event type
 */
export function formatMainEvent(eventId, relatedData) {
  if (!relatedData.main_events) return eventId;

  const event = relatedData.main_events.find((e) => e.id === eventId);
  if (!event) return eventId;

  const eventType = relatedData.event_types?.find((et) => et.id === event.event_type_id);
  const eventTypeName = eventType?.name || 'Unknown';

  return `${eventTypeName} - ${event.year}`;
}

/**
 * Get formatted display value for sub events
 * Shows sub event name with main event context
 */
export function formatSubEvent(subEventId, relatedData) {
  if (!relatedData.sub_events) return subEventId;

  const subEvent = relatedData.sub_events.find((se) => se.id === subEventId);
  if (!subEvent) return subEventId;

  const mainEvent = relatedData.main_events?.find((me) => me.id === subEvent.main_event_id);
  const eventType = relatedData.event_types?.find((et) => et.id === mainEvent?.event_type_id);

  if (mainEvent && eventType) {
    return `${subEvent.name} (${eventType.name} - ${mainEvent.year})`;
  }

  return subEvent.name;
}

/**
 * Convert place number to ordinal string
 */
export function formatPlace(place) {
  const placeMap = {
    1: '1st',
    2: '2nd',
    3: '3rd',
  };
  return placeMap[place] || place.toString();
}

/**
 * Get display label for a column value
 * Handles special formatting for known column types
 */
export function formatColumnValue(value, columnName, tableName, relatedData) {
  if (value === null || value === undefined) {
    return '-';
  }

  // Special formatting for specific columns
  if (columnName === 'place') {
    return formatPlace(value);
  }

  if (columnName === 'picture_url') {
    return value ? 'View' : '-';
  }

  if (columnName === 'year') {
    return value.toString();
  }

  return value.toString();
}
