import { supabase } from '../supabase';

/**
 * Fetch recipients based on filters
 * @param {object} filters - Filter options (branch_id, year)
 * @returns {Promise<array>} - Array of recipient objects
 */
export const fetchRecipients = async (filters = {}) => {
  try {
    let query = supabase
      .from('recipients')
      .select('id, name, email, year, branch_id, branches(id, name)');

    if (filters.branch_id) {
      query = query.eq('branch_id', filters.branch_id);
    }

    if (filters.year) {
      query = query.eq('year', filters.year);
    }

    const { data, error } = await query;

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching recipients:', error);
    return [];
  }
};

/**
 * Fetch available branches for filtering
 * @returns {Promise<array>} - Array of branch objects
 */
export const fetchBranchesForFiltering = async () => {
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
 * Fetch available years for filtering
 * @returns {Promise<array>} - Array of years
 */
export const fetchYearsForFiltering = async () => {
  try {
    const { data, error } = await supabase
      .from('recipients')
      .select('year')
      .not('year', 'is', null)
      .order('year', { ascending: false });

    if (error) throw error;

    // Get unique years
    const uniqueYears = [...new Set((data || []).map((r) => r.year))];
    return uniqueYears.sort((a, b) => b - a);
  } catch (error) {
    console.error('Error fetching years:', error);
    return [];
  }
};

/**
 * Save email draft
 * @param {object} draft - Draft object with subject, body, etc.
 * @returns {Promise<object>} - Saved draft with ID
 */
export const saveDraft = async (draft) => {
  try {
    const { data, error } = await supabase
      .from('email_drafts')
      .insert([
        {
          subject: draft.subject,
          body: draft.body,
          from_name: draft.fromName,
          from_email: draft.fromEmail,
          filters: draft.filters || {},
          recipient_count: draft.recipientCount || 0,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
      .select();

    if (error) throw error;
    return { success: true, data: data?.[0] };
  } catch (error) {
    console.error('Error saving draft:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Fetch saved drafts
 * @returns {Promise<array>} - Array of draft objects
 */
export const fetchDrafts = async () => {
  try {
    const { data, error } = await supabase
      .from('email_drafts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching drafts:', error);
    return [];
  }
};

/**
 * Delete draft
 * @param {number} draftId - Draft ID
 * @returns {Promise<object>} - Operation result
 */
export const deleteDraft = async (draftId) => {
  try {
    const { error } = await supabase
      .from('email_drafts')
      .delete()
      .eq('id', draftId);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error('Error deleting draft:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Send emails to recipients via API route
 * @param {object} emailData - Email configuration
 * @returns {Promise<object>} - Send result with success/failure counts
 */
export const sendEmails = async (emailData) => {
  try {
    const response = await fetch('/api/send-emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error sending emails:', error);
    return {
      success: false,
      error: error.message,
      successCount: 0,
      failureCount: 0,
    };
  }
};

/**
 * Save email campaign record
 * @param {object} campaign - Campaign data
 * @returns {Promise<object>} - Saved campaign
 */
export const saveCampaign = async (campaign) => {
  try {
    const { data, error } = await supabase
      .from('email_campaigns')
      .insert([
        {
          subject: campaign.subject,
          body: campaign.body,
          from_name: campaign.fromName,
          from_email: campaign.fromEmail,
          recipient_count: campaign.recipientCount,
          filters: campaign.filters || {},
          status: 'sent',
          sent_at: new Date().toISOString(),
        },
      ])
      .select();

    if (error) throw error;
    return { success: true, data: data?.[0] };
  } catch (error) {
    console.error('Error saving campaign:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Fetch campaign history
 * @returns {Promise<array>} - Array of campaign objects
 */
export const fetchCampaigns = async () => {
  try {
    const { data, error } = await supabase
      .from('email_campaigns')
      .select('*')
      .order('sent_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching campaigns:', error);
    return [];
  }
};
