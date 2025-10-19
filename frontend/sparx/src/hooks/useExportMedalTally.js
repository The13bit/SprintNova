import { useState, useCallback } from 'react';
import {
  fetchMainEventYears,
  fetchWinnersByMainEventYear,
  prepareExportData,
  convertToCSV,
  convertToJSON,
  convertToHTML,
  downloadFile,
} from '../lib/api/exportApi';

/**
 * Hook to manage medal tally export functionality
 * @returns {object} - Export data, loading states, and export functions
 */
export const useExportMedalTally = () => {
  const [mainEventYears, setMainEventYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState(null);
  const [exportData, setExportData] = useState(null);
  const [isLoadingYears, setIsLoadingYears] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [error, setError] = useState(null);

  // Load available main event years
  const loadMainEventYears = useCallback(async () => {
    try {
      setIsLoadingYears(true);
      setError(null);
      const years = await fetchMainEventYears();
      setMainEventYears(years);
    } catch (err) {
      console.error('Error loading main event years:', err);
      setError(err.message || 'Failed to load main event years');
    } finally {
      setIsLoadingYears(false);
    }
  }, []);

  // Load data for selected year
  const loadDataForYear = useCallback(async (year) => {
    try {
      setIsLoadingData(true);
      setError(null);
      setSelectedYear(year);

      const winners = await fetchWinnersByMainEventYear(year);
      const prepared = prepareExportData(winners, year);
      setExportData(prepared);
    } catch (err) {
      console.error(`Error loading data for year ${year}:`, err);
      setError(err.message || `Failed to load data for year ${year}`);
    } finally {
      setIsLoadingData(false);
    }
  }, []);

  // Export to CSV
  const exportToCSV = useCallback(() => {
    if (!exportData) return;
    try {
      const csv = convertToCSV(exportData);
      downloadFile(csv, `medal-tally-${exportData.year}.csv`, 'text/csv');
    } catch (err) {
      console.error('Error exporting to CSV:', err);
      setError('Failed to export to CSV');
    }
  }, [exportData]);

  // Export to JSON
  const exportToJSON = useCallback(() => {
    if (!exportData) return;
    try {
      const json = convertToJSON(exportData);
      downloadFile(json, `medal-tally-${exportData.year}.json`, 'application/json');
    } catch (err) {
      console.error('Error exporting to JSON:', err);
      setError('Failed to export to JSON');
    }
  }, [exportData]);

  // Export to HTML
  const exportToHTML = useCallback(() => {
    if (!exportData) return;
    try {
      const html = convertToHTML(exportData);
      downloadFile(html, `medal-tally-${exportData.year}.html`, 'text/html');
    } catch (err) {
      console.error('Error exporting to HTML:', err);
      setError('Failed to export to HTML');
    }
  }, [exportData]);

  // Export to PDF (via HTML print)
  const exportToPDF = useCallback(() => {
    if (!exportData) return;
    try {
      const html = convertToHTML(exportData);
      const newWindow = window.open('', '_blank');
      newWindow.document.write(html);
      newWindow.document.close();
      setTimeout(() => {
        newWindow.print();
      }, 250);
    } catch (err) {
      console.error('Error exporting to PDF:', err);
      setError('Failed to export to PDF');
    }
  }, [exportData]);

  return {
    mainEventYears,
    selectedYear,
    exportData,
    isLoadingYears,
    isLoadingData,
    error,
    loadMainEventYears,
    loadDataForYear,
    exportToCSV,
    exportToJSON,
    exportToHTML,
    exportToPDF,
  };
};
