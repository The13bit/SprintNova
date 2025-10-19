'use client';

import { useState, useEffect } from 'react';
import FormInput from '@/components/forms/FormInput';
import FormSelect from '@/components/forms/FormSelect';
import FormSubmit from '@/components/forms/FormSubmit';
import DataDisplay from '@/components/DataDisplay';
import { insertData } from '@/lib/api/insertData';
import { fetchData } from '@/lib/api/fetchData';
import { ProtectedRoute } from '@/components/ProtectedRoute';

export default function AddMainEvents() {
  const [formData, setFormData] = useState({
    year: '',
    event_type_id: '',
  });
  const [eventTypes, setEventTypes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [errors, setErrors] = useState({});

  // Fetch event types on mount
  useEffect(() => {
    const loadEventTypes = async () => {
      setIsFetching(true);
      const data = await fetchData('event_types', {
        orderBy: { column: 'id', ascending: true },
      });
      setEventTypes(data);
      setIsFetching(false);
    };
    loadEventTypes();
  }, []);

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
    if (!formData.year.trim()) {
      newErrors.year = 'Year is required';
    } else if (!/^\d{4}$/.test(formData.year)) {
      newErrors.year = 'Year must be 4 digits';
    }
    if (!formData.event_type_id) {
      newErrors.event_type_id = 'Event type is required';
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

    const result = await insertData('main_events', {
      year: parseInt(formData.year),
      event_type_id: parseInt(formData.event_type_id),
    });

    if (result.success) {
      setMessage({ type: 'success', text: result.message });
      setFormData({ year: '', event_type_id: '' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } else {
      setMessage({ type: 'error', text: result.message });
    }

    setIsLoading(false);
  };

  if (isFetching) {
    return (
      <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
        <p>Loading event types...</p>
      </div>
    );
  }

  return (
    <ProtectedRoute>
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow p-8">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Add Main Event</h1>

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
          label="Year"
          name="year"
          type="number"
          value={formData.year}
          onChange={handleChange}
          placeholder="e.g., 2024"
          required
          error={errors.year}
        />

        <FormSelect
          label="Event Type"
          name="event_type_id"
          value={formData.event_type_id}
          onChange={handleChange}
          options={eventTypes}
          required
          error={errors.event_type_id}
          placeholder="Select event type"
        />

        <FormSubmit isLoading={isLoading} label="Add Main Event" onClick={handleSubmit} />
      </div>

      {/* Data Display Section */}
      <div className="mt-8 max-w-6xl mx-auto">
        <DataDisplay tableName="main_events" />
      </div>
    </div>
    </ProtectedRoute>
  );
}
