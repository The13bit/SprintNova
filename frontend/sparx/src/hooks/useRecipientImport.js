import { useState, useCallback } from 'react';
import {
  fetchBranches,
  fetchYears,
  parseCSV,
  parseExcel,
  processRecipientData,
  insertRecipients,
  generateErrorReport,
  downloadFile,
} from '../lib/api/recipientImportApi';

/**
 * Hook to manage recipient file import
 * @returns {object} - Import state and functions
 */
export const useRecipientImport = () => {
  const [file, setFile] = useState(null);
  const [branches, setBranches] = useState([]);
  const [years, setYears] = useState([]);
  const [parsedData, setParsedData] = useState(null);
  const [validRows, setValidRows] = useState([]);
  const [invalidRows, setInvalidRows] = useState([]);
  const [summary, setSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isInserting, setIsInserting] = useState(false);
  const [insertResult, setInsertResult] = useState(null);
  const [error, setError] = useState(null);

  // Load branches and years on hook initialization
  const loadValidationData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const [branchesData, yearsData] = await Promise.all([
        fetchBranches(),
        fetchYears(),
      ]);
      setBranches(branchesData);
      setYears(yearsData);
    } catch (err) {
      console.error('Error loading validation data:', err);
      setError('Failed to load branches and years for validation');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Handle file selection
  const handleFileSelect = useCallback((selectedFile) => {
    setFile(selectedFile);
    setParsedData(null);
    setValidRows([]);
    setInvalidRows([]);
    setSummary(null);
    setInsertResult(null);
    setError(null);
  }, []);

  // Parse file
  const parseFile = useCallback(async () => {
    if (!file) {
      setError('Please select a file first');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      let data;
      const fileName = file.name.toLowerCase();

      if (fileName.endsWith('.csv')) {
        const text = await file.text();
        data = parseCSV(text);
      } else if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls')) {
        const arrayBuffer = await file.arrayBuffer();
        data = await parseExcel(arrayBuffer);
      } else {
        throw new Error('Unsupported file format. Please use CSV or Excel files.');
      }

      if (data.length === 0) {
        throw new Error('No data found in file');
      }

      setParsedData(data);

      // Process and validate
      if (branches.length === 0 || years.length === 0) {
        await loadValidationData();
      }

      const processed = processRecipientData(data, branches, years);
      setValidRows(processed.validRows);
      setInvalidRows(processed.invalidRows);
      setSummary(processed.summary);
    } catch (err) {
      console.error('Error parsing file:', err);
      setError(err.message || 'Error parsing file');
    } finally {
      setIsLoading(false);
    }
  }, [file, branches, years, loadValidationData]);

  // Insert valid rows
  const insertData = useCallback(async () => {
    if (validRows.length === 0) {
      setError('No valid rows to insert');
      return;
    }

    try {
      setIsInserting(true);
      setError(null);

      const result = await insertRecipients(validRows, branches);
      setInsertResult(result);

      if (!result.success) {
        setError(result.message);
      }
    } catch (err) {
      console.error('Error inserting data:', err);
      setError(err.message || 'Error inserting data');
    } finally {
      setIsInserting(false);
    }
  }, [validRows, branches]);

  // Download error report
  const downloadErrors = useCallback(() => {
    if (invalidRows.length === 0) {
      setError('No errors to download');
      return;
    }

    try {
      const csv = generateErrorReport(invalidRows);
      downloadFile(csv, `recipient-import-errors-${new Date().toISOString().split('T')[0]}.csv`, 'text/csv');
    } catch (err) {
      console.error('Error downloading error report:', err);
      setError('Failed to download error report');
    }
  }, [invalidRows]);

  // Reset everything
  const reset = useCallback(() => {
    setFile(null);
    setParsedData(null);
    setValidRows([]);
    setInvalidRows([]);
    setSummary(null);
    setInsertResult(null);
    setError(null);
  }, []);

  return {
    file,
    branches,
    years,
    parsedData,
    validRows,
    invalidRows,
    summary,
    insertResult,
    isLoading,
    isInserting,
    error,
    handleFileSelect,
    parseFile,
    insertData,
    downloadErrors,
    reset,
    loadValidationData,
  };
};
