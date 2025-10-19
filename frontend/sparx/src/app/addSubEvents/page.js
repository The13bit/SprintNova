'use client';

import { useState, useEffect } from 'react';
import FormInput from '@/components/forms/FormInput';
import FormSelect from '@/components/forms/FormSelect';
import FormSubmit from '@/components/forms/FormSubmit';
import DataDisplay from '@/components/DataDisplay';
import { insertData } from '@/lib/api/insertData';
import { fetchData } from '@/lib/api/fetchData';
import { ProtectedRoute } from '@/components/ProtectedRoute';

export default function AddSubEvents() {
  const [formData, setFormData] = useState({
    main_event_id: '',
    name: '',
    description: '',
    category_id: '',
    phase_id: '',
    year: '',
  });
  const [mainEvents, setMainEvents] = useState([]);
  const [eventTypes, setEventTypes] = useState([]); // New: store event types for lookup
  const [categories, setCategories] = useState([]);
  const [phases, setPhases] = useState([]);
  const [years, setYears] = useState([]); // New: store unique years
  const [filteredMainEvents, setFilteredMainEvents] = useState([]); // New: filtered by year
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [errors, setErrors] = useState({});

  // Fetch data on mount
  useEffect(() => {
    const loadData = async () => {
      setIsFetching(true);
      const [mainEventsData, eventTypesData, categoriesData, phasesData] = await Promise.all([
        fetchData('main_events', { orderBy: { column: 'id', ascending: true } }),
        fetchData('event_types', { orderBy: { column: 'id', ascending: true } }),
        fetchData('event_categories', { orderBy: { column: 'id', ascending: true } }),
        fetchData('event_phases', { orderBy: { column: 'id', ascending: true } }),
      ]);
      setMainEvents(mainEventsData);
      setEventTypes(eventTypesData);
      setCategories(categoriesData);
      setPhases(phasesData);

      // Extract unique years and sort in descending order
      const uniqueYears = [...new Set(mainEventsData.map(event => event.year))].sort((a, b) => b - a);
      setYears(uniqueYears);

      setIsFetching(false);
    };
    loadData();
  }, []);

  // Filter main events when year is selected
  useEffect(() => {
    if (formData.year) {
      const filtered = mainEvents.filter(event => event.year === parseInt(formData.year));
      setFilteredMainEvents(filtered);
      // Reset main_event_id when year changes
      setFormData(prev => ({
        ...prev,
        main_event_id: '',
      }));
    } else {
      setFilteredMainEvents([]);
    }
  }, [formData.year, mainEvents]);

  // Helper function to get event type name
  const getEventTypeName = (eventTypeId) => {
    const eventType = eventTypes.find(et => et.id === eventTypeId);
    return eventType?.name || 'Unknown';
  };

  // Get formatted main event options with event type names
  const getFormattedMainEventOptions = () => {
    return filteredMainEvents.map(event => ({
      id: event.id,
      label: `${event.year} - ${getEventTypeName(event.event_type_id)}`,
    }));
  };

  // Get year options
  const yearOptions = years.map(year => ({
    id: year.toString(),
    label: year.toString(),
  }));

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
    if (!formData.year) {
      newErrors.year = 'Year is required';
    }
    if (!formData.main_event_id) {
      newErrors.main_event_id = 'Main event is required';
    }
    if (!formData.name.trim()) {
      newErrors.name = 'Sub-event name is required';
    }
    if (!formData.category_id) {
      newErrors.category_id = 'Category is required';
    }
    if (!formData.phase_id) {
      newErrors.phase_id = 'Phase is required';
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

    const result = await insertData('sub_events', {
      main_event_id: parseInt(formData.main_event_id),
      name: formData.name.trim(),
      description: formData.description.trim() || null,
      category_id: parseInt(formData.category_id),
      phase_id: parseInt(formData.phase_id),
    });

    if (result.success) {
      setMessage({ type: 'success', text: result.message });
      setFormData({
        main_event_id: '',
        name: '',
        description: '',
        category_id: '',
        phase_id: '',
        year: '',
      });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } else {
      setMessage({ type: 'error', text: result.message });
    }

    setIsLoading(false);
  };

  if (isFetching) {
    return (
      <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
        <p>Loading data...</p>
      </div>
    );
  }

  return (
    <ProtectedRoute>
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow p-8">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Add Sub-Event</h1>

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

        <FormSelect
          label="Year"
          name="year"
          value={formData.year}
          onChange={handleChange}
          options={yearOptions}
          required
          error={errors.year}
          placeholder="Select year"
        />

        <FormSelect
          label="Main Event"
          name="main_event_id"
          value={formData.main_event_id}
          onChange={handleChange}
          options={getFormattedMainEventOptions()}
          required
          error={errors.main_event_id}
          placeholder="Select main event"
          disabled={!formData.year}
        />

        <FormInput
          label="Sub-Event Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g., Coding Contest"
          required
          error={errors.name}
        />

        <div className="mb-4">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Description (Optional)
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter event description"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows="3"
          />
        </div>

        <FormSelect
          label="Category"
          name="category_id"
          value={formData.category_id}
          onChange={handleChange}
          options={categories}
          required
          error={errors.category_id}
          placeholder="Select category"
        />

        <FormSelect
          label="Phase"
          name="phase_id"
          value={formData.phase_id}
          onChange={handleChange}
          options={phases}
          required
          error={errors.phase_id}
          placeholder="Select phase"
        />

        <FormSubmit isLoading={isLoading} label="Add Sub-Event" onClick={handleSubmit} />
      </div>

      {/* Data Display Section */}
      <div className="mt-8 max-w-6xl mx-auto">
        <DataDisplay tableName="sub_events" />
      </div>
    </div>
    </ProtectedRoute>
  );
}
