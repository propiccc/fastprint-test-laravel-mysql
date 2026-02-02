import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

// Components
import Create from '../../../../Components/Button/Create';
import Update from '../../../../Components/Button/Update';
import Cancel from '../../../../Components/Button/Cancel';
import FormLoading from '../../../../Components/Loading/FormLoading';

import axios from '../../../../Utils/ApiAxios';

// Constants
const FORM_TYPES = {
  CREATE: 'create',
  UPDATE: 'update'
};

const INITIAL_FORM_DATA = {
  username: '',
  email: '',
  password: '',
  password_confirmation: ''
};

// Custom hooks
const useFormValidation = () => {
  const validateForm = useCallback((formData, type) => {
    const errors = {};

    // Required field validation
    if (!formData.username?.trim()) {
      errors.username = ['Username is required'];
    }

    if (!formData.email?.trim()) {
      errors.email = ['Email is required'];
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = ['Please enter a valid email address'];
    }

    // Password validation for create
    if (type === FORM_TYPES.CREATE) {
      if (!formData.password?.trim()) {
        errors.password = ['Password is required'];
      } else if (formData.password.length < 6) {
        errors.password = ['Password must be at least 6 characters'];
      }

      if (!formData.password_confirmation?.trim()) {
        errors.password_confirmation = ['Password confirmation is required'];
      } else if (formData.password !== formData.password_confirmation) {
        errors.password_confirmation = ['Password confirmation must match password'];
      }
    }

    return Object.keys(errors).length > 0 ? errors : null;
  }, []);

  return { validateForm };
};

// Form field component for reusability
const FormField = React.memo(({
  id,
  name,
  type = 'text',
  label,
  value,
  placeholder,
  required = false,
  error,
  onChange,
  className = ''
}) => (
  <div className={`flex flex-col md:w-[15rem] xl:w-1/6 gap-y-1 ${className}`}>
    <label className='font-semibold text-sm' htmlFor={id}>
      {label}
      {required && <span className='font-semibold text-red-600 ml-1'>*</span>}
    </label>
    <input
      id={id}
      type={type}
      name={name}
      value={value}
      placeholder={placeholder}
      autoComplete={type === 'password' ? 'new-password' : 'off'}
      onChange={onChange}
      className={`px-2 py-1 border rounded-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
        error ? 'border-red-500 bg-red-50' : 'border-gray-400 hover:border-gray-500'
      }`}
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : undefined}
    />
    {error && (
      <div id={`${id}-error`} className="text-red-600 px-2" role="alert">
        {error.map((message, index) => (
          <div key={index} className='text-sm'>• {message}</div>
        ))}
      </div>
    )}
  </div>
));

FormField.displayName = 'FormField';

const UserForm = ({ DataEdit, setFormToggle, Type }) => {
  const queryClient = useQueryClient();
  const { validateForm } = useFormValidation();

  // State management
  const [errors, setErrors] = useState(null);
  const [formData, setFormData] = useState(() => ({
    username: DataEdit?.name || '',
    email: DataEdit?.email || '',
    password: '',
    password_confirmation: ''
  }));

  // Memoized values
  const isUpdateMode = useMemo(() => Type === FORM_TYPES.UPDATE, [Type]);
  const formTitle = useMemo(() =>
    isUpdateMode ? 'Edit User' : 'Create New User',
    [isUpdateMode]
  );

  // API mutation
  const submitMutation = useMutation({
    mutationFn: useCallback(async (data) => {
      // Client-side validation
      const validationErrors = validateForm(data, Type);
      if (validationErrors) {
        throw { validation: validationErrors };
      }

      const formDataToSend = new FormData();
      const url = isUpdateMode
        ? `/api/v1/user/${DataEdit.uuid}/update`
        : '/api/v1/user/store';

      if (isUpdateMode) {
        formDataToSend.append('_method', 'PUT');
      }

      // Append form data
      Object.entries(data).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          formDataToSend.append(key, value);
        }
      });

      const response = await axios.post(url, formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data;
    }, [validateForm, Type, isUpdateMode, DataEdit?.uuid]),

    onSuccess: useCallback((data) => {
      const message = data?.message || `User ${isUpdateMode ? 'updated' : 'created'} successfully`;
      toast.success(message);

      // Reset form and close
      setFormData(INITIAL_FORM_DATA);
      setErrors(null);
      setFormToggle(false);

      // Invalidate queries to refresh data
      queryClient.invalidateQueries(['users']);
    }, [isUpdateMode, setFormToggle, queryClient]),

    onError: useCallback((error) => {
      console.error('Form submission error:', error);

      // Handle different error types
      if (error?.validation) {
        setErrors(error.validation);
      } else if (error.response?.data?.res?.code === 422) {
        setErrors(error.response.data.data);
      } else if (error.response?.status === 422) {
        setErrors(error.response.data.errors || {});
      } else {
        setErrors(null);
      }

      const errorMessage = error.response?.data?.message ||
                          error.message ||
                          'Something went wrong. Please try again.';
      toast.error(errorMessage);
    }, [])
  });

  // Event handlers
  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear field-specific error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  }, [errors]);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    setErrors(null);
    submitMutation.mutate(formData);
  }, [formData, submitMutation]);

  const handleCancel = useCallback(() => {
    if (submitMutation.isPending) return;

    // Check if form has changes
    const hasChanges = Object.keys(formData).some(key =>
      formData[key] !== (DataEdit?.[key === 'username' ? 'name' : key] || '')
    );

    if (hasChanges) {
      if (window.confirm('You have unsaved changes. Are you sure you want to cancel?')) {
        handleFormClose();
      }
    } else {
      handleFormClose();
    }
  }, [formData, DataEdit, submitMutation.isPending]);

  const handleFormClose = useCallback(() => {
    setFormData(INITIAL_FORM_DATA);
    setErrors(null);
    setFormToggle(false);
  }, [setFormToggle]);

  // Form fields configuration
  const formFields = useMemo(() => [
    {
      id: 'username',
      name: 'username',
      label: 'Username',
      value: formData.username,
      placeholder: 'Enter username',
      required: true,
      error: errors?.username
    },
    {
      id: 'email',
      name: 'email',
      type: 'email',
      label: 'Email',
      value: formData.email,
      placeholder: 'Enter email address',
      required: true,
      error: errors?.email
    },
    {
      id: 'password',
      name: 'password',
      type: 'password',
      label: isUpdateMode ? 'New Password (leave blank to keep current)' : 'Password',
      value: formData.password,
      placeholder: isUpdateMode ? 'Enter new password' : 'Enter password',
      required: !isUpdateMode,
      error: errors?.password
    },
    {
      id: 'password_confirmation',
      name: 'password_confirmation',
      type: 'password',
      label: 'Confirm Password',
      value: formData.password_confirmation,
      placeholder: 'Confirm your password',
      required: !isUpdateMode || !!formData.password,
      error: errors?.password_confirmation
    }
  ], [formData, errors, isUpdateMode]);

  // Effects
  useEffect(() => {
    if (DataEdit && isUpdateMode) {
      setFormData({
        username: DataEdit.name || '',
        email: DataEdit.email || '',
        password: '',
        password_confirmation: ''
      });
    }
  }, [DataEdit, isUpdateMode]);

  useEffect(() => {
    if (errors) {
      const timer = setTimeout(() => {
        setErrors(null);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [errors]);

  return (
    <div className="w-full relative bg-white rounded-sm shadow-sm mb-1">
      {/* Header */}
      <div className="flex justify-between border-b border-gray-200 bg-gray-50 px-5 py-3 items-center">
        <h2 className="font-semibold text-gray-800">{formTitle}</h2>
        {isUpdateMode && DataEdit && (
          <span className="text-sm text-gray-600">ID: {DataEdit.uuid}</span>
        )}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="relative">
        {/* Loading Overlay */}
        {submitMutation.isPending && <FormLoading />}

        {/* Form Fields */}
        <div className="p-5">
          <div className="flex flex-wrap gap-4 xl:flex-col w-full">
            {formFields.map((field) => (
              <FormField
                key={field.id}
                {...field}
                onChange={handleInputChange}
              />
            ))}
          </div>

          {/* General Error Message */}
          {errors?.general && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-600 text-sm">{errors.general}</p>
            </div>
          )}
        </div>

        {/* Form Actions */}
        <div className="border-t border-gray-200 px-5 py-3 bg-gray-50 flex gap-2">
          <Cancel
            onClick={handleCancel}
            disabled={submitMutation.isPending}
          />
          {isUpdateMode ? (
            <Update disabled={submitMutation.isPending} />
          ) : (
            <Create disabled={submitMutation.isPending} />
          )}
        </div>
      </form>
    </div>
  );
};

export default UserForm;
