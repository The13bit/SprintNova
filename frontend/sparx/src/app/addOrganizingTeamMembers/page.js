'use client';

import { useState, useEffect } from 'react';
import FormInput from '@/components/forms/FormInput';
import FormSelect from '@/components/forms/FormSelect';
import FormFileInput from '@/components/forms/FormFileInput';
import FormSubmit from '@/components/forms/FormSubmit';
import DataDisplay from '@/components/DataDisplay';
import { insertData } from '@/lib/api/insertData';
import { fetchData } from '@/lib/api/fetchData';
import { uploadFile, generateUniqueFilename } from '@/lib/api/uploadFile';
import { ProtectedRoute } from '@/components/ProtectedRoute';

export default function AddOrganizingTeamMembers() {
  const [formData, setFormData] = useState({
    full_name: '',
    position: '',
    branch_id: '',
    academic_year_id: '',
    picture_file: null,
  });
  const [branches, setBranches] = useState([]);
  const [academicYears, setAcademicYears] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(null);

  // Fetch branches and academic years on mount
  useEffect(() => {
    const loadData = async () => {
      setIsFetching(true);
      const [branchesData, yearsData] = await Promise.all([
        fetchData('branches', { orderBy: { column: 'id', ascending: true } }),
        fetchData('academic_years', { orderBy: { column: 'id', ascending: true } }),
      ]);
      setBranches(branchesData);
      setAcademicYears(yearsData);
      setIsFetching(false);
    };
    loadData();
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

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setErrors((prev) => ({
          ...prev,
          picture_file: 'Please select an image file',
        }));
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          picture_file: 'File size must be less than 5MB',
        }));
        return;
      }

      setFormData((prev) => ({
        ...prev,
        picture_file: file,
      }));

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);

      // Clear error
      if (errors.picture_file) {
        setErrors((prev) => ({
          ...prev,
          picture_file: '',
        }));
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    }
    if (!formData.position.trim()) {
      newErrors.position = 'Position is required';
    }
    if (!formData.branch_id) {
      newErrors.branch_id = 'Branch is required';
    }
    if (!formData.academic_year_id) {
      newErrors.academic_year_id = 'Academic year is required';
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

    let pictureUrl = null;

    // Upload picture if provided
    if (formData.picture_file) {
      const filename = generateUniqueFilename('organizer');
      const fileExtension = formData.picture_file.type.split('/')[1];
      const filePath = `organizing_team_members/${filename}.${fileExtension}`;

      const uploadResult = await uploadFile(
        formData.picture_file,
        'assets',
        filePath
      );

      if (!uploadResult.success) {
        setMessage({ type: 'error', text: 'Failed to upload image: ' + uploadResult.message });
        setIsLoading(false);
        return;
      }

      pictureUrl = uploadResult.publicUrl;
    }

    const result = await insertData('organizing_team_members', {
      full_name: formData.full_name.trim(),
      position: formData.position.trim(),
      branch_id: parseInt(formData.branch_id),
      academic_year_id: parseInt(formData.academic_year_id),
      picture_url: pictureUrl,
    });

    if (result.success) {
      setMessage({ type: 'success', text: result.message });
      setFormData({
        full_name: '',
        position: '',
        branch_id: '',
        academic_year_id: '',
        picture_file: null,
      });
      setPreview(null);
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
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Add Organizing Team Member</h1>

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
          label="Full Name"
          name="full_name"
          value={formData.full_name}
          onChange={handleChange}
          placeholder="Enter full name"
          required
          error={errors.full_name}
        />

        <FormInput
          label="Position"
          name="position"
          value={formData.position}
          onChange={handleChange}
          placeholder="e.g., Event Coordinator"
          required
          error={errors.position}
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

        <FormFileInput
          label="Profile Picture"
          name="picture_file"
          accept="image/*"
          onChange={handleFileChange}
          preview={preview}
          error={errors.picture_file}
        />

        <FormSubmit isLoading={isLoading} label="Add Team Member" onClick={handleSubmit} />
      </div>

      {/* Data Display Section */}
      <div className="mt-8 max-w-6xl mx-auto">
        <DataDisplay tableName="organizing_team_members" />
      </div>
    </div>
    </ProtectedRoute>
  );
}
