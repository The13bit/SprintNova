import { useState, useCallback } from 'react';
import {
  fetchRecipients,
  fetchBranchesForFiltering,
  fetchYearsForFiltering,
  sendEmails,
  saveDraft,
  fetchDrafts,
  deleteDraft,
  saveCampaign,
  fetchCampaigns,
} from '../lib/api/emailApi';

/**
 * Hook to manage email sending functionality
 * @returns {object} - Email management state and functions
 */
export const useEmailManager = () => {
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [fromName, setFromName] = useState('');
  const [fromEmail, setFromEmail] = useState('');
  
  const [filters, setFilters] = useState({ branch_id: null, year: null });
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);
  
  const [branches, setBranches] = useState([]);
  const [years, setYears] = useState([]);
  const [recipients, setRecipients] = useState([]);
  
  const [drafts, setDrafts] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  
  const [isLoadingRecipients, setIsLoadingRecipients] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  const [isLoadingDrafts, setIsLoadingDrafts] = useState(false);
  
  const [error, setError] = useState(null);
  const [sendResult, setSendResult] = useState(null);

  // Load filter options
  const loadFilterOptions = useCallback(async () => {
    try {
      setError(null);
      const [branchesData, yearsData] = await Promise.all([
        fetchBranchesForFiltering(),
        fetchYearsForFiltering(),
      ]);
      setBranches(branchesData);
      setYears(yearsData);
    } catch (err) {
      setError('Failed to load filter options');
      console.error(err);
    }
  }, []);

  // Load recipients based on filters
  const loadRecipients = useCallback(async () => {
    try {
      setIsLoadingRecipients(true);
      setError(null);

      const newFilters = {};
      if (selectedBranch) newFilters.branch_id = selectedBranch;
      if (selectedYear) newFilters.year = selectedYear;

      const recipientsData = await fetchRecipients(newFilters);
      setRecipients(recipientsData);
      setFilters(newFilters);
    } catch (err) {
      setError('Failed to load recipients');
      console.error(err);
    } finally {
      setIsLoadingRecipients(false);
    }
  }, [selectedBranch, selectedYear]);

  // Send emails
  const handleSendEmails = useCallback(async () => {
    if (!subject.trim()) {
      setError('Subject is required');
      return;
    }

    if (!body.trim()) {
      setError('Email body is required');
      return;
    }

    if (!fromEmail.trim()) {
      setError('From email is required');
      return;
    }

    if (recipients.length === 0) {
      setError('No recipients selected');
      return;
    }

    try {
      setIsSending(true);
      setError(null);

      const result = await sendEmails({
        subject,
        body,
        fromName: fromName || 'SprintNova',
        fromEmail,
        filters,
      });

      setSendResult(result);

      if (result.success) {
        // Save campaign
        await saveCampaign({
          subject,
          body,
          fromName: fromName || 'SprintNova',
          fromEmail,
          recipientCount: recipients.length,
          filters,
        });

        // Clear form after successful send
        setSubject('');
        setBody('');
      } else {
        setError(result.error || 'Failed to send emails');
      }
    } catch (err) {
      setError('Error sending emails');
      console.error(err);
    } finally {
      setIsSending(false);
    }
  }, [subject, body, fromEmail, fromName, recipients, filters]);

  // Save draft
  const handleSaveDraft = useCallback(async () => {
    if (!subject.trim()) {
      setError('Subject is required');
      return;
    }

    if (!body.trim()) {
      setError('Email body is required');
      return;
    }

    try {
      setIsSavingDraft(true);
      setError(null);

      const result = await saveDraft({
        subject,
        body,
        fromName,
        fromEmail,
        filters,
        recipientCount: recipients.length,
      });

      if (result.success) {
        // Reload drafts
        const draftsData = await fetchDrafts();
        setDrafts(draftsData);
      } else {
        setError(result.error || 'Failed to save draft');
      }
    } catch (err) {
      setError('Error saving draft');
      console.error(err);
    } finally {
      setIsSavingDraft(false);
    }
  }, [subject, body, fromName, fromEmail, recipients, filters]);

  // Load draft
  const loadDraft = useCallback((draft) => {
    setSubject(draft.subject);
    setBody(draft.body);
    setFromName(draft.from_name);
    setFromEmail(draft.from_email);
    if (draft.filters) {
      setSelectedBranch(draft.filters.branch_id || null);
      setSelectedYear(draft.filters.year || null);
    }
  }, []);

  // Delete draft
  const handleDeleteDraft = useCallback(
    async (draftId) => {
      try {
        const result = await deleteDraft(draftId);
        if (result.success) {
          const updatedDrafts = await fetchDrafts();
          setDrafts(updatedDrafts);
        } else {
          setError(result.error || 'Failed to delete draft');
        }
      } catch (err) {
        setError('Error deleting draft');
        console.error(err);
      }
    },
    []
  );

  // Load drafts
  const loadDraftsData = useCallback(async () => {
    try {
      setIsLoadingDrafts(true);
      const draftsData = await fetchDrafts();
      setDrafts(draftsData);
    } catch (err) {
      setError('Failed to load drafts');
      console.error(err);
    } finally {
      setIsLoadingDrafts(false);
    }
  }, []);

  // Load campaigns
  const loadCampaignsData = useCallback(async () => {
    try {
      const campaignsData = await fetchCampaigns();
      setCampaigns(campaignsData);
    } catch (err) {
      setError('Failed to load campaigns');
      console.error(err);
    }
  }, []);

  // Clear draft
  const clearDraft = useCallback(() => {
    setSubject('');
    setBody('');
    setFromName('');
    setFromEmail('');
    setSendResult(null);
  }, []);

  return {
    // Form state
    subject,
    setSubject,
    body,
    setBody,
    fromName,
    setFromName,
    fromEmail,
    setFromEmail,

    // Filter state
    filters,
    selectedBranch,
    setSelectedBranch,
    selectedYear,
    setSelectedYear,

    // Data state
    branches,
    years,
    recipients,
    drafts,
    campaigns,

    // Loading state
    isLoadingRecipients,
    isSending,
    isSavingDraft,
    isLoadingDrafts,

    // Error state
    error,
    setError,
    sendResult,

    // Functions
    loadFilterOptions,
    loadRecipients,
    handleSendEmails,
    handleSaveDraft,
    loadDraft,
    handleDeleteDraft,
    loadDraftsData,
    loadCampaignsData,
    clearDraft,
  };
};
