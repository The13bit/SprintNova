'use client';

import { useState, useEffect } from 'react';
import FormSelect from '@/components/forms/FormSelect';
import FormSubmit from '@/components/forms/FormSubmit';
import DataDisplay from '@/components/DataDisplay';
import { insertData } from '@/lib/api/insertData';
import { fetchData } from '@/lib/api/fetchData';
import { ProtectedRoute } from '@/components/ProtectedRoute';

export default function AddMainEventOrganizers() {
  const [formData, setFormData] = useState({
    year: '',
    event_type_id: '',
    main_event_id: '',
    organizer_id: '',
  });
  const [mainEvents, setMainEvents] = useState([]);
  const [eventTypes, setEventTypes] = useState([]);
  const [organizers, setOrganizers] = useState([]);
  const [years, setYears] = useState([]);
  const [filteredEventTypes, setFilteredEventTypes] = useState([]);
  const [filteredMainEvents, setFilteredMainEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [errors, setErrors] = useState({});

  // Fetch data on mount
  useEffect(() => {
    const loadData = async () => {
      setIsFetching(true);
      const [mainEventsData, organizersData, eventTypesData] = await Promise.all([
        fetchData('main_events', { orderBy: { column: 'id', ascending: true } }),
        fetchData('organizing_team_members', { orderBy: { column: 'id', ascending: true } }),
        fetchData('event_types', { orderBy: { column: 'id', ascending: true } }),
      ]);
      setMainEvents(mainEventsData);
      setOrganizers(organizersData);
      setEventTypes(eventTypesData);
      
      // Extract unique years from main_events
      const uniqueYears = [...new Set(mainEventsData.map(me => me.year))].sort((a, b) => b - a);
      setYears(uniqueYears.map(year => ({ id: year, label: year.toString() })));
      
      setIsFetching(false);
    };
    loadData();
  }, []);

  // Filter event types by year
  useEffect(() => {
    if (formData.year) {
      const yearInt = parseInt(formData.year);
      const mainEventsForYear = mainEvents.filter(event => event.year === yearInt);
      const eventTypeIdsForYear = [...new Set(mainEventsForYear.map(e => e.event_type_id))];
      
      const filtered = eventTypes.filter(et => eventTypeIdsForYear.includes(et.id));
      setFilteredEventTypes(filtered);
      
      // Reset event_type_id when year changes
      setFormData(prev => ({
        ...prev,
        event_type_id: '',
        main_event_id: '',
      }));
    } else {
      setFilteredEventTypes([]);
    }
  }, [formData.year, mainEvents, eventTypes]);

  // Filter main events by year and event type
  useEffect(() => {
    if (formData.year && formData.event_type_id) {
      const yearInt = parseInt(formData.year);
      const eventTypeInt = parseInt(formData.event_type_id);
      
      const filtered = mainEvents.filter(
        event => event.year === yearInt && event.event_type_id === eventTypeInt
      );
      setFilteredMainEvents(filtered);
      
      // Reset main_event_id when event_type changes
      setFormData(prev => ({
        ...prev,
        main_event_id: '',
      }));
    } else {
      setFilteredMainEvents([]);
    }
  }, [formData.year, formData.event_type_id, mainEvents]);

  // Helper function to get event type name
  const getEventTypeName = (eventTypeId) => {
    const eventType = eventTypes.find(et => et.id === eventTypeId);
    return eventType?.name || 'Unknown';
  };

  // Get formatted event type options
  const getFormattedEventTypeOptions = () => {
    return filteredEventTypes.map(et => ({
      id: et.id,
      label: et.name,
    }));
  };

  // Get formatted main event options with year and event type
  const getFormattedMainEventOptions = () => {
    console.log(filteredMainEvents)
    return filteredMainEvents.map(me => ({
      id: me.id,
      label: `(${getEventTypeName(me.event_type_id)} - ${me.year})`,
    }));
  };

  const yearOptions = years.map(year => ({
    id: year.id,
    label: year.label,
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
    if (!formData.event_type_id) {
      newErrors.event_type_id = 'Event type is required';
    }
    if (!formData.main_event_id) {
      newErrors.main_event_id = 'Main event is required';
    }
    if (!formData.organizer_id) {
      newErrors.organizer_id = 'Organizer is required';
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

    const result = await insertData('main_event_organizers', {
      main_event_id: parseInt(formData.main_event_id),
      organizer_id: parseInt(formData.organizer_id),
    });

    if (result.success) {
      setMessage({ type: 'success', text: result.message });
      setFormData({
        year: '',
        event_type_id: '',
        main_event_id: '',
        organizer_id: '',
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
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Add Main Event Organizer</h1>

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
          label="Event Type"
          name="event_type_id"
          value={formData.event_type_id}
          onChange={handleChange}
          options={getFormattedEventTypeOptions()}
          required
          error={errors.event_type_id}
          placeholder="Select event type"
          disabled={!formData.year}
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
          disabled={!formData.event_type_id}
        />

        <FormSelect
          label="Organizer"
          name="organizer_id"
          value={formData.organizer_id}
          onChange={handleChange}
          options={organizers}
          required
          error={errors.organizer_id}
          placeholder="Select organizer"
        />

        <FormSubmit isLoading={isLoading} label="Add Event Organizer" onClick={handleSubmit} />
      </div>

      {/* Data Display Section */}
      <div className="mt-8 max-w-6xl mx-auto">
        <DataDisplay tableName="main_event_organizers" />
      </div>
    </div>
    </ProtectedRoute>
  );
}
