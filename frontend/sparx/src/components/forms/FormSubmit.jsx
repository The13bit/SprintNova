'use client';

export default function FormSubmit({
  isLoading = false,
  label = 'Submit',
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isLoading}
      className={`w-full px-4 py-2 rounded-lg font-medium text-white transition-colors ${
        isLoading
          ? 'bg-gray-400 cursor-not-allowed'
          : 'bg-blue-600 hover:bg-blue-700'
      }`}
    >
      {isLoading ? 'Submitting...' : label}
    </button>
  );
}
