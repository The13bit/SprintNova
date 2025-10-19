'use client';

import { useState, useEffect } from 'react';
import FormInput from '@/components/forms/FormInput';
import FormSelect from '@/components/forms/FormSelect';
import FormSubmit from '@/components/forms/FormSubmit';
import DataDisplay from '@/components/DataDisplay';
import { insertData } from '@/lib/api/insertData';
import { fetchData } from '@/lib/api/fetchData';
import { ProtectedRoute } from '@/components/ProtectedRoute';

export default function AddWinners() {
  const [formData, setFormData] = useState({
    year: '',
    event_type_id: '',
    sub_event_id: '',
    place: '',
    winner_name: '',
    branch_id: '',
    academic_year_id: '',
  });
  const [mainEvents, setMainEvents] = useState([]);
  const [eventTypes, setEventTypes] = useState([]);
  const [subEvents, setSubEvents] = useState([]);
  const [branches, setBranches] = useState([]);
  const [academicYears, setAcademicYears] = useState([]);
  const [years, setYears] = useState([]);
  const [filteredEventTypes, setFilteredEventTypes] = useState([]);
  const [filteredSubEvents, setFilteredSubEvents] = useState([]);
  const [winners, setWinners] = useState([]); // New: fetch winners to check duplicates
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [errors, setErrors] = useState({});

  const placeOptions = [
    { id: 1, label: '1st Place' },
    { id: 2, label: '2nd Place' },
    { id: 3, label: '3rd Place' },
  ];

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

  // Get formatted sub event options with event details
  const getFormattedSubEventOptions = () => {
    return filteredSubEvents.map(se => ({
      id: se.id,
      label: se.name,
    }));
  };

  // Get year options
  const yearOptions = years.map(year => ({
    id: year.toString(),
    label: year.toString(),
  }));

  // Get available places for selected sub-event
  const getAvailablePlaces = () => {
    if (!formData.sub_event_id) return placeOptions;
    
    const subEventId = parseInt(formData.sub_event_id);
    const takenPlaces = winners
      .filter(w => w.sub_event_id === subEventId)
      .map(w => w.place);
    
    return placeOptions.filter(option => !takenPlaces.includes(option.id));
  };

  // Get taken places for display
  const getTakenPlaces = () => {
    if (!formData.sub_event_id) return [];
    
    const subEventId = parseInt(formData.sub_event_id);
    return winners
      .filter(w => w.sub_event_id === subEventId)
      .map(w => {
        const placeText = w.place === 1 ? '1st' : w.place === 2 ? '2nd' : '3rd';
        return `${placeText} - ${w.winner_name}`;
      });
  };

  // Fetch data on mount
  useEffect(() => {
    const loadData = async () => {
      setIsFetching(true);
      const [mainEventsData, eventTypesData, subEventsData, branchesData, yearsData, winnersData] = await Promise.all([
        fetchData('main_events', { orderBy: { column: 'id', ascending: true } }),
        fetchData('event_types', { orderBy: { column: 'id', ascending: true } }),
        fetchData('sub_events', { orderBy: { column: 'id', ascending: true } }),
        fetchData('branches', { orderBy: { column: 'id', ascending: true } }),
        fetchData('academic_years', { orderBy: { column: 'id', ascending: true } }),
        fetchData('winners', { orderBy: { column: 'id', ascending: true } }), // New: fetch existing winners
      ]);
      setMainEvents(mainEventsData);
      setEventTypes(eventTypesData);
      setSubEvents(subEventsData);
      setBranches(branchesData);
      setAcademicYears(yearsData);
      setWinners(winnersData); // New: store winners

      // Extract unique years and sort in descending order
      const uniqueYears = [...new Set(mainEventsData.map(event => event.year))].sort((a, b) => b - a);
      setYears(uniqueYears);

      setIsFetching(false);
    };
    loadData();
  }, []);

  // Filter event types when year is selected
  useEffect(() => {
    if (formData.year) {
      const yearInt = parseInt(formData.year);
      const mainEventsForYear = mainEvents.filter(event => event.year === yearInt);
      const eventTypeIds = [...new Set(mainEventsForYear.map(e => e.event_type_id))];
      const eventTypesForYear = eventTypes.filter(et => eventTypeIds.includes(et.id));
      setFilteredEventTypes(eventTypesForYear);
      // Reset event_type and sub_event when year changes
      setFormData(prev => ({
        ...prev,
        event_type_id: '',
        sub_event_id: '',
      }));
    } else {
      setFilteredEventTypes([]);
    }
  }, [formData.year, mainEvents, eventTypes]);

  // Filter sub events when year and event_type are selected
  useEffect(() => {
    if (formData.year && formData.event_type_id) {
      const yearInt = parseInt(formData.year);
      const eventTypeInt = parseInt(formData.event_type_id);
      
      // Get main events for this year and event type
      const mainEventsForYearAndType = mainEvents.filter(
        event => event.year === yearInt && event.event_type_id === eventTypeInt
      );
      const mainEventIds = mainEventsForYearAndType.map(e => e.id);
      
      // Get sub events for these main events
      const subEventsFiltered = subEvents.filter(se => mainEventIds.includes(se.main_event_id));
      setFilteredSubEvents(subEventsFiltered);
      
      // Reset sub_event when event_type changes
      setFormData(prev => ({
        ...prev,
        sub_event_id: '',
      }));
    } else {
      setFilteredSubEvents([]);
    }
  }, [formData.year, formData.event_type_id, mainEvents, subEvents]);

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
    if (!formData.sub_event_id) {
      newErrors.sub_event_id = 'Sub-event is required';
    }
    if (!formData.place) {
      newErrors.place = 'Place is required';
    }
    if (!formData.winner_name.trim()) {
      newErrors.winner_name = 'Winner name is required';
    }
    if (!formData.branch_id) {
      newErrors.branch_id = 'Branch is required';
    }
    if (!formData.academic_year_id) {
      newErrors.academic_year_id = 'Academic year is required';
    }

    // Check if this sub_event + place combination already exists
    if (formData.sub_event_id && formData.place) {
      const subEventId = parseInt(formData.sub_event_id);
      const place = parseInt(formData.place);
      
      const duplicate = winners.find(
        w => w.sub_event_id === subEventId && w.place === place
      );
      
      if (duplicate) {
        const placeText = place === 1 ? '1st' : place === 2 ? '2nd' : '3rd';
        newErrors.place = `${placeText} place is already taken for this sub-event. Please choose a different place or sub-event.`;
      }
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

    const result = await insertData('winners', {
      sub_event_id: parseInt(formData.sub_event_id),
      place: parseInt(formData.place),
      winner_name: formData.winner_name.trim(),
      branch_id: parseInt(formData.branch_id),
      academic_year_id: parseInt(formData.academic_year_id),
    });

    if (result.success) {
      setMessage({ type: 'success', text: result.message });
      setFormData({
        year: '',
        event_type_id: '',
        sub_event_id: '',
        place: '',
        winner_name: '',
        branch_id: '',
        academic_year_id: '',
      });
      
      // Refresh winners data to update available places
      try {
        const updatedWinners = await fetchData('winners');
        setWinners(updatedWinners);
      } catch (error) {
        console.error('Failed to refresh winners data:', error);
      }
      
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
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Add Winner</h1>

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
          label="Sub Event"
          name="sub_event_id"
          value={formData.sub_event_id}
          onChange={handleChange}
          options={getFormattedSubEventOptions()}
          required
          error={errors.sub_event_id}
          placeholder="Select sub-event"
          disabled={!formData.event_type_id}
        />

        <FormSelect
          label="Place"
          name="place"
          value={formData.place}
          onChange={handleChange}
          options={getAvailablePlaces()}
          required
          error={errors.place}
          placeholder="Select placement"
        />

        {formData.sub_event_id && getTakenPlaces().length > 0 && (
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800 font-semibold mb-2">Already taken:</p>
            {getTakenPlaces().map((place, idx) => (
              <p key={idx} className="text-sm text-blue-700">• {place}</p>
            ))}
          </div>
        )}

        <FormInput
          label="Winner Name"
          name="winner_name"
          value={formData.winner_name}
          onChange={handleChange}
          placeholder="Enter winner name"
          required
          error={errors.winner_name}
        />

        <FormSelect
          label="Branch"
          name="branch_id"
          value={formData.branch_id}
          onChange={handleChange}
          options={branches}
          required
          error={errors.branch_id}
          placeholder="Select branch"
        />

        <FormSelect
          label="Academic Year"
          name="academic_year_id"
          value={formData.academic_year_id}
          onChange={handleChange}
          options={academicYears}
          required
          error={errors.academic_year_id}
          placeholder="Select academic year"
        />

        <FormSubmit isLoading={isLoading} label="Add Winner" onClick={handleSubmit} />
      </div>

      {/* Data Display Section */}
      <div className="mt-8 max-w-6xl mx-auto">
        <DataDisplay tableName="winners" />
      </div>
    </div>
    </ProtectedRoute>
  );
}
