import { supabase } from '../supabase';

/**
 * Fetch all branches for validation
 * @returns {Promise<array>} - Array of branch objects
 */
export const fetchBranches = async () => {
  try {
    const { data, error } = await supabase
      .from('branches')
      .select('id, name')
      .order('name', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching branches:', error);
    return [];
  }
};

/**
 * Fetch all years for validation
 * @returns {Promise<array>} - Array of year objects
 */
export const fetchYears = async () => {
  try {
    const { data, error } = await supabase
      .from('academic_years')
      .select('id, code')
      .order('code', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching years:', error);
    return [];
  }
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email
 */
export const validateEmail = (email) => {
  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$/;
  return emailRegex.test(email);
};

/**
 * Validate a single recipient row
 * @param {object} row - Row data
 * @param {array} branches - Available branches
 * @param {array} years - Available years
 * @returns {object} - Validation result with errors array
 */
export const validateRecipientRow = (row, branches, years) => {
  const errors = [];

  // Validate name
  if (!row.name || typeof row.name !== 'string' || row.name.trim() === '') {
    errors.push('Name is required and must be text');
  }

  // Validate email
  if (!row.email || typeof row.email !== 'string') {
    errors.push('Email is required');
  } else if (!validateEmail(row.email.trim())) {
    errors.push(`Invalid email format: ${row.email}`);
  }

  // Validate year (optional)
  if (row.year) {
    const year = parseInt(row.year, 10);
    if (isNaN(year)) {
      errors.push(`Year must be a valid number: ${row.year}`);
    }
  }

  // Validate branch (optional)
  if (row.branch && typeof row.branch === 'string') {
    const branchExists = branches.some(
      (b) => b.name.toLowerCase() === row.branch.toLowerCase()
    );
    if (!branchExists) {
      errors.push(`Branch not found: ${row.branch}`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    row,
  };
};

/**
 * Process and validate CSV/Excel data
 * @param {array} rows - Array of row objects
 * @param {array} branches - Available branches
 * @param {array} years - Available years
 * @returns {object} - Processed data with valid and invalid rows
 */
export const processRecipientData = (rows, branches, years) => {
  const validRows = [];
  const invalidRows = [];

  rows.forEach((row, index) => {
    const validation = validateRecipientRow(row, branches, years);

    if (validation.isValid) {
      validRows.push({
        ...row,
        rowNumber: index + 2, // +2 because row 1 is header
      });
    } else {
      invalidRows.push({
        rowNumber: index + 2,
        name: row.name || 'N/A',
        email: row.email || 'N/A',
        errors: validation.errors,
      });
    }
  });

  return {
    validRows,
    invalidRows,
    summary: {
      totalRows: rows.length,
      validCount: validRows.length,
      invalidCount: invalidRows.length,
      successRate: rows.length > 0 ? Math.round((validRows.length / rows.length) * 100) : 0,
    },
  };
};

/**
 * Insert recipient rows into database
 * @param {array} rows - Valid recipient rows to insert
 * @param {array} branches - Available branches (for mapping)
 * @returns {object} - Insert result with success and error counts
 */
export const insertRecipients = async (rows, branches) => {
  const successCount = { count: 0 };
  const errorCount = { count: 0 };
  const errors = [];

  try {
    // Create branch map for quick lookup
    const branchMap = {};
    branches.forEach((b) => {
      branchMap[b.name.toLowerCase()] = b.id;
    });

    // Prepare rows for insertion
    const recipientsToInsert = rows.map((row) => ({
      name: row.name.trim(),
      email: row.email.trim().toLowerCase(),
      year: row.year ? parseInt(row.year, 10) : null,
      branch_id: row.branch ? branchMap[row.branch.toLowerCase()] : null,
    }));

    // Insert in batches to avoid overloading
    const batchSize = 100;
    for (let i = 0; i < recipientsToInsert.length; i += batchSize) {
      const batch = recipientsToInsert.slice(i, i + batchSize);

      const { error } = await supabase
        .from('recipients')
        .insert(batch);

      if (error) {
        errorCount.count += batch.length;
        errors.push({
          batch: Math.floor(i / batchSize) + 1,
          message: error.message,
        });
      } else {
        successCount.count += batch.length;
      }
    }

    return {
      success: true,
      successCount: successCount.count,
      errorCount: errorCount.count,
      errors: errors.length > 0 ? errors : null,
      message: `Successfully inserted ${successCount.count} recipients. Failed: ${errorCount.count}`,
    };
  } catch (error) {
    console.error('Error inserting recipients:', error);
    return {
      success: false,
      successCount: successCount.count,
      errorCount: errorCount.count,
      errors: [{ message: error.message }],
      message: `Error during insertion: ${error.message}`,
    };
  }
};

/**
 * Parse CSV content
 * @param {string} csvContent - CSV file content
 * @returns {array} - Array of parsed rows
 */
export const parseCSV = (csvContent) => {
  const lines = csvContent.trim().split('\n');
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
  const rows = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map((v) => v.trim());
    if (values.some((v) => v)) {
      // Skip empty lines
      const row = {};
      headers.forEach((header, index) => {
        row[header] = values[index] || '';
      });
      rows.push(row);
    }
  }

  return rows;
};

/**
 * Parse Excel content using simple approach
 * For full Excel support, use a library like xlsx
 * @param {ArrayBuffer} excelContent - Excel file content
 * @returns {array} - Array of parsed rows
 */
export const parseExcel = async (excelContent) => {
  try {
    // Dynamically import xlsx library
    const { read, utils } = await import('xlsx');

    const workbook = read(excelContent, { type: 'array' });
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = utils.sheet_to_json(worksheet);

    // Normalize keys to lowercase
    return rows.map((row) => {
      const normalizedRow = {};
      Object.keys(row).forEach((key) => {
        normalizedRow[key.toLowerCase()] = row[key];
      });
      return normalizedRow;
    });
  } catch (error) {
    console.error('Error parsing Excel file:', error);
    throw new Error('Failed to parse Excel file. Make sure xlsx library is installed.');
  }
};

/**
 * Generate CSV export of invalid rows
 * @param {array} invalidRows - Array of invalid row objects
 * @returns {string} - CSV content
 */
export const generateErrorReport = (invalidRows) => {
  let csv = 'Row Number,Name,Email,Errors\n';

  invalidRows.forEach((row) => {
    const errorMessage = row.errors.join(' | ');
    csv += `${row.rowNumber},"${row.name}","${row.email}","${errorMessage}"\n`;
  });

  return csv;
};

/**
 * Download file
 * @param {string} content - File content
 * @param {string} filename - Filename
 * @param {string} mimeType - MIME type
 */
export const downloadFile = (content, filename, mimeType = 'text/plain') => {
  const element = document.createElement('a');
  element.setAttribute('href', `data:${mimeType};charset=utf-8,${encodeURIComponent(content)}`);
  element.setAttribute('download', filename);
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};
