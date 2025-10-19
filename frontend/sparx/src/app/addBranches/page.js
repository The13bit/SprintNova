'use client';

import { useState } from 'react';
import FormInput from '@/components/forms/FormInput';
import FormSubmit from '@/components/forms/FormSubmit';
import DataDisplay from '@/components/DataDisplay';
import { insertData } from '@/lib/api/insertData';
import { ProtectedRoute } from '@/components/ProtectedRoute';

export default function AddBranches() {
  const [formData, setFormData] = useState({
    name: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Branch name is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setMessage({ type: '', text: '' });

    const result = await insertData('branches', {
      name: formData.name.trim(),
    });

    if (result.success) {
      setMessage({ type: 'success', text: result.message });
      setFormData({ name: '' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } else {
      setMessage({ type: 'error', text: result.message });
    }

    setIsLoading(false);
  };

  return (
    <ProtectedRoute>
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow p-8">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Add Branch</h1>

        {message.text && (
          <div
            className={`mb-4 p-4 rounded-lg ${
              message.type === 'success'
                ? 'bg-green-50 text-green-800 border border-green-200'
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}
          >
            {message.text}
          </div>
        )}

        <FormInput
          label="Branch Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g., CSE, ECE, ME"
          required
          error={errors.name}
        />

        <FormSubmit isLoading={isLoading} label="Add Branch" onClick={handleSubmit} />
      </div>

      {/* Data Display Section */}
      <div className="mt-8 max-w-6xl mx-auto">
        <DataDisplay tableName="branches" />
      </div>
    </div>
    </ProtectedRoute>
  );
}
