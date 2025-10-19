'use client';

import { useEffect, useState } from 'react';
import {
  Send,
  Save,
  Trash2,
  ArrowLeft,
  Loader,
  AlertCircle,
  CheckCircle,
  Users,
  FileText,
  History,
} from 'lucide-react';
import Link from 'next/link';
import { useEmailManager } from '@/hooks/useEmailManager';

export default function EmailSenderPage() {
  const {
    subject,
    setSubject,
    body,
    setBody,
    fromName,
    setFromName,
    fromEmail,
    setFromEmail,
    selectedBranch,
    setSelectedBranch,
    selectedYear,
    setSelectedYear,
    branches,
    years,
    recipients,
    drafts,
    campaigns,
    isLoadingRecipients,
    isSending,
    isSavingDraft,
    isLoadingDrafts,
    error,
    setError,
    sendResult,
    loadFilterOptions,
    loadRecipients,
    handleSendEmails,
    handleSaveDraft,
    loadDraft,
    handleDeleteDraft,
    loadDraftsData,
    loadCampaignsData,
    clearDraft,
  } = useEmailManager();

  const [activeTab, setActiveTab] = useState('compose');
  const [showDrafts, setShowDrafts] = useState(false);
  const [showCampaigns, setShowCampaigns] = useState(false);

  // Load initial data
  useEffect(() => {
    loadFilterOptions();
    loadDraftsData();
    loadCampaignsData();
  }, [loadFilterOptions, loadDraftsData, loadCampaignsData]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/analytics"
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Analytics
          </Link>

          <h1 className="text-4xl font-bold text-white mb-2">Email Campaign Manager</h1>
          <p className="text-slate-300">
            Draft and send emails to recipients filtered by branch or year
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-3 mb-8 border-b border-slate-700">
          <button
            onClick={() => setActiveTab('compose')}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === 'compose'
                ? 'border-blue-600 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-300'
            }`}
          >
            <FileText className="w-4 h-4 inline mr-2" />
            Compose
          </button>
          <button
            onClick={() => setActiveTab('drafts')}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === 'drafts'
                ? 'border-blue-600 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-300'
            }`}
          >
            <Save className="w-4 h-4 inline mr-2" />
            Drafts ({drafts.length})
          </button>
          <button
            onClick={() => setActiveTab('campaigns')}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === 'campaigns'
                ? 'border-blue-600 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-300'
            }`}
          >
            <History className="w-4 h-4 inline mr-2" />
            Sent Campaigns ({campaigns.length})
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-200 font-medium">Error</p>
                <p className="text-red-100 text-sm">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Compose Tab */}
        {activeTab === 'compose' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Email Editor */}
            <div className="lg:col-span-2 space-y-6">
              {/* From Fields */}
              <div className="bg-white rounded-lg border border-slate-200 p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-4">From</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Sender Name
                    </label>
                    <input
                      type="text"
                      value={fromName}
                      onChange={(e) => setFromName(e.target.value)}
                      placeholder="e.g., SprintNova Team"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={fromEmail}
                      onChange={(e) => setFromEmail(e.target.value)}
                      placeholder="sender@example.com"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                    />
                  </div>
                </div>
              </div>

              {/* Subject */}
              <div className="bg-white rounded-lg border border-slate-200 p-6">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Email subject"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                />
              </div>

              {/* Body Editor */}
              <div className="bg-white rounded-lg border border-slate-200 p-6">
                <div className="mb-3 flex justify-between items-center">
                  <label className="block text-sm font-semibold text-slate-700">
                    Email Body *
                  </label>
                  <p className="text-xs text-slate-500">
                    Use {'{name}'} and {'{email}'} as placeholders
                  </p>
                </div>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Write your email here..."
                  rows={12}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 font-mono text-sm"
                />
              </div>

              {/* Preview */}
              {subject && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-700 font-semibold mb-2">Preview:</p>
                  <p className="text-xs text-blue-600 mb-1">To: recipient@example.com</p>
                  <p className="text-sm font-semibold text-blue-900">{subject}</p>
                </div>
              )}
            </div>

            {/* Right: Recipient Selection */}
            <div className="space-y-6">
              {/* Filters */}
              <div className="bg-white rounded-lg border border-slate-200 p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Recipients</h2>

                {/* Branch Filter */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Filter by Branch
                  </label>
                  <select
                    value={selectedBranch || ''}
                    onChange={(e) => setSelectedBranch(e.target.value ? parseInt(e.target.value) : null)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  >
                    <option value="">All Branches</option>
                    {branches.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Year Filter */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Filter by Year
                  </label>
                  <select
                    value={selectedYear || ''}
                    onChange={(e) => setSelectedYear(e.target.value ? parseInt(e.target.value) : null)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  >
                    <option value="">All Years</option>
                    {years.map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Load Recipients Button */}
                <button
                  onClick={loadRecipients}
                  disabled={isLoadingRecipients}
                  className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  {isLoadingRecipients ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      Loading...
                    </>
                  ) : (
                    <>
                      <Users className="w-4 h-4" />
                      Load Recipients
                    </>
                  )}
                </button>

                {/* Recipient Count */}
                {recipients.length > 0 && (
                  <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-2xl font-bold text-blue-900">{recipients.length}</p>
                    <p className="text-sm text-blue-600">Recipients selected</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <button
                  onClick={handleSendEmails}
                  disabled={isSending || recipients.length === 0}
                  className="w-full px-4 py-3 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  {isSending ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Emails
                    </>
                  )}
                </button>

                <button
                  onClick={handleSaveDraft}
                  disabled={isSavingDraft}
                  className="w-full px-4 py-3 bg-slate-600 hover:bg-slate-700 disabled:bg-slate-400 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  {isSavingDraft ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Save as Draft
                    </>
                  )}
                </button>

                <button
                  onClick={clearDraft}
                  className="w-full px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
                >
                  Clear
                </button>
              </div>

              {/* Send Result */}
              {sendResult && sendResult.success && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-green-900">Emails sent successfully!</p>
                      <p className="text-sm text-green-700 mt-1">
                        ✓ {sendResult.successCount} sent
                        {sendResult.failureCount > 0 && ` • ✗ ${sendResult.failureCount} failed`}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Drafts Tab */}
        {activeTab === 'drafts' && (
          <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
            {drafts.length === 0 ? (
              <div className="p-12 text-center">
                <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">No drafts yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                        Subject
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                        Recipients
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                        Created
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {drafts.map((draft) => (
                      <tr key={draft.id} className="border-b border-slate-200 hover:bg-slate-50">
                        <td className="px-6 py-4 text-sm text-slate-900">{draft.subject}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {draft.recipient_count} recipients
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {new Date(draft.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <button
                            onClick={() => loadDraft(draft)}
                            className="text-blue-600 hover:text-blue-700 font-medium mr-3"
                          >
                            Load
                          </button>
                          <button
                            onClick={() => handleDeleteDraft(draft.id)}
                            className="text-red-600 hover:text-red-700 font-medium"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Campaigns Tab */}
        {activeTab === 'campaigns' && (
          <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
            {campaigns.length === 0 ? (
              <div className="p-12 text-center">
                <History className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">No campaigns sent yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                        Subject
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                        Recipients
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                        From
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                        Sent
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {campaigns.map((campaign) => (
                      <tr key={campaign.id} className="border-b border-slate-200 hover:bg-slate-50">
                        <td className="px-6 py-4 text-sm text-slate-900">{campaign.subject}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {campaign.recipient_count}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {campaign.from_email}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {new Date(campaign.sent_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
