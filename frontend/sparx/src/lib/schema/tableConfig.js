/**
 * Table Configuration
 * Defines schema, columns, foreign keys, and cascade relationships for all tables
 */

export const tableConfig = {
  event_types: {
    displayName: 'Event Types',
    tableName: 'event_types',
    primaryKey: 'id',
    columns: [
      { name: 'id', type: 'number', label: 'ID', hidden: true },
      { name: 'name', type: 'string', label: 'Event Type Name' },
    ],
    cascades: [
      { table: 'main_events', column: 'event_type_id', displayName: 'Main Events' },
    ],
  },

  event_categories: {
    displayName: 'Event Categories',
    tableName: 'event_categories',
    primaryKey: 'id',
    columns: [
      { name: 'id', type: 'number', label: 'ID', hidden: true },
      { name: 'name', type: 'string', label: 'Category Name' },
    ],
    cascades: [
      { table: 'sub_events', column: 'category_id', displayName: 'Sub-Events' },
    ],
  },

  event_phases: {
    displayName: 'Event Phases',
    tableName: 'event_phases',
    primaryKey: 'id',
    columns: [
      { name: 'id', type: 'number', label: 'ID', hidden: true },
      { name: 'name', type: 'string', label: 'Phase Name' },
    ],
    cascades: [
      { table: 'sub_events', column: 'phase_id', displayName: 'Sub-Events' },
    ],
  },

  branches: {
    displayName: 'Branches',
    tableName: 'branches',
    primaryKey: 'id',
    columns: [
      { name: 'id', type: 'number', label: 'ID', hidden: true },
      { name: 'name', type: 'string', label: 'Branch Name' },
    ],
    cascades: [
      { table: 'winners', column: 'branch_id', displayName: 'Winners' },
      { table: 'organizing_team_members', column: 'branch_id', displayName: 'Team Members' },
    ],
  },

  academic_years: {
    displayName: 'Academic Years',
    tableName: 'academic_years',
    primaryKey: 'id',
    columns: [
      { name: 'id', type: 'number', label: 'ID', hidden: true },
      { name: 'code', type: 'string', label: 'Year Code' },
    ],
    cascades: [
      { table: 'winners', column: 'academic_year_id', displayName: 'Winners' },
      { table: 'organizing_team_members', column: 'academic_year_id', displayName: 'Team Members' },
    ],
  },

  organizing_team_members: {
    displayName: 'Team Members',
    tableName: 'organizing_team_members',
    primaryKey: 'id',
    columns: [
      { name: 'id', type: 'number', label: 'ID', hidden: true },
      { name: 'full_name', type: 'string', label: 'Full Name' },
      { name: 'position', type: 'string', label: 'Position' },
      {
        name: 'branch_id',
        type: 'select',
        label: 'Branch',
        fk: { table: 'branches', idColumn: 'id', displayColumn: 'name' },
      },
      {
        name: 'academic_year_id',
        type: 'select',
        label: 'Academic Year',
        fk: { table: 'academic_years', idColumn: 'id', displayColumn: 'code' },
      },
      { name: 'picture_url', type: 'string', label: 'Picture URL', hidden: true },
    ],
    cascades: [
      { table: 'main_event_organizers', column: 'organizer_id', displayName: 'Event Organizer Links' },
    ],
  },

  main_events: {
    displayName: 'Main Events',
    tableName: 'main_events',
    primaryKey: 'id',
    columns: [
      { name: 'id', type: 'number', label: 'ID', hidden: true },
      { name: 'year', type: 'number', label: 'Year' },
      {
        name: 'event_type_id',
        type: 'select',
        label: 'Event Type',
        fk: { table: 'event_types', idColumn: 'id', displayColumn: 'name' },
      },
    ],
    cascades: [
      { table: 'sub_events', column: 'main_event_id', displayName: 'Sub-Events' },
      { table: 'main_event_organizers', column: 'main_event_id', displayName: 'Event Organizers' },
    ],
  },

  sub_events: {
    displayName: 'Sub-Events',
    tableName: 'sub_events',
    primaryKey: 'id',
    columns: [
      { name: 'id', type: 'number', label: 'ID', hidden: true },
      {
        name: 'main_event_id',
        type: 'select',
        label: 'Main Event',
        fk: { table: 'main_events', idColumn: 'id', displayColumn: 'id' },
      },
      { name: 'name', type: 'string', label: 'Sub-Event Name' },
      { name: 'description', type: 'string', label: 'Description' },
      {
        name: 'category_id',
        type: 'select',
        label: 'Category',
        fk: { table: 'event_categories', idColumn: 'id', displayColumn: 'name' },
      },
      {
        name: 'phase_id',
        type: 'select',
        label: 'Phase',
        fk: { table: 'event_phases', idColumn: 'id', displayColumn: 'name' },
      },
    ],
    cascades: [
      { table: 'winners', column: 'sub_event_id', displayName: 'Winners' },
    ],
  },

  winners: {
    displayName: 'Winners',
    tableName: 'winners',
    primaryKey: 'id',
    columns: [
      { name: 'id', type: 'number', label: 'ID', hidden: true },
      {
        name: 'sub_event_id',
        type: 'select',
        label: 'Sub-Event',
        fk: { table: 'sub_events', idColumn: 'id', displayColumn: 'name' },
      },
      { name: 'place', type: 'number', label: 'Place' },
      { name: 'winner_name', type: 'string', label: 'Winner Name' },
      {
        name: 'branch_id',
        type: 'select',
        label: 'Branch',
        fk: { table: 'branches', idColumn: 'id', displayColumn: 'name' },
      },
      {
        name: 'academic_year_id',
        type: 'select',
        label: 'Academic Year',
        fk: { table: 'academic_years', idColumn: 'id', displayColumn: 'code' },
      },
    ],
    cascades: [],
  },

  main_event_organizers: {
    displayName: 'Event Organizers',
    tableName: 'main_event_organizers',
    primaryKey: ['main_event_id', 'organizer_id'],
    columns: [
      {
        name: 'main_event_id',
        type: 'select',
        label: 'Main Event',
        fk: { table: 'main_events', idColumn: 'id', displayColumn: 'id' },
      },
      {
        name: 'organizer_id',
        type: 'select',
        label: 'Organizer',
        fk: { table: 'organizing_team_members', idColumn: 'id', displayColumn: 'full_name' },
      },
    ],
    cascades: [],
  },
};

/**
 * Get all tables that have FK references to the given table
 * Used for cascade detection
 */
export function getTablesReferencingTable(tableName) {
  const references = [];

  Object.entries(tableConfig).forEach(([, config]) => {
    config.columns.forEach((column) => {
      if (column.fk && column.fk.table === tableName) {
        references.push({
          table: config.tableName,
          column: column.name,
          displayName: config.displayName,
        });
      }
    });
  });

  return references;
}

/**
 * Get table config by name
 */
export function getTableConfig(tableName) {
  return tableConfig[tableName];
}

/**
 * Get all related tables for FK resolution
 */
export function getRelatedTables(tableName) {
  const config = tableConfig[tableName];
  if (!config) return [];

  const relatedTables = new Set();

  config.columns.forEach((column) => {
    if (column.fk) {
      relatedTables.add(column.fk.table);
    }
  });

  return Array.from(relatedTables);
}
