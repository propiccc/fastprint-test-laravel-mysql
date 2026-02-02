import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

// Components
import Create from '../../../../Components/Button/Create';
import Update from '../../../../Components/Button/Update';
import Cancel from '../../../../Components/Button/Cancel';
import FormLoading from '../../../../Components/Loading/FormLoading';
import Select from 'react-select';

import axios from '../../../../Utils/ApiAxios'

// Constants
const FORM_TYPES = {
    CREATE: 'create',
    UPDATE: 'update'
};

const INITIAL_FORM_DATA = {
    permission_name: '',
};


// FormField.displayName = 'FormField';

const Form = ({ DataEdit, setFormToggle, Type }) => {
    const queryClient = useQueryClient();

    // State management
    const [errors, setErrors] = useState(null);
    const [options, setOptions] = useState({
        types: [
            { label: "Menu", value: "menu" },
            { label: "Permission", value: "perm" },
        ]
    });
    const [formData, setFormData] = useState(() => ({
        permission_name: DataEdit?.name || '',
    }));

    // Memoized values
    const isUpdateMode = useMemo(() => Type === FORM_TYPES.UPDATE, [Type]);
    const formTitle = useMemo(() =>
        isUpdateMode ? 'Edit Data' : 'Create New Data',
        [isUpdateMode]
    );

    // API mutation
    const submitMutation = useMutation({
        mutationFn: useCallback(async (data) => {
            const formDataToSend = new FormData();
            const url = isUpdateMode
                ? `/api/v1/permission/${DataEdit.id}/update`
                : '/api/v1/permission/store';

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
        }, [Type, isUpdateMode, DataEdit?.uuid]),

        onSuccess: useCallback((data) => {
            queryClient.invalidateQueries(['permission']);
            const message = data?.message || `Role ${isUpdateMode ? 'updated' : 'created'} successfully`;
            toast.success(message);

            // Reset form and close
            setFormData(INITIAL_FORM_DATA);
            setErrors(null);
            setFormToggle(false);

            // Invalidate queries to refresh data
        }, [isUpdateMode, setFormToggle, queryClient]),

        onError: useCallback((error) => {

            if (error?.validation) {
                setErrors(error.validation);
            } else if (error.response?.data?.res?.code === 422) {
                setErrors(error.response.data.data);
            } else if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {});
            } else {
                setErrors(null);
            }

            const errorMessage = error.response?.data?.message || error.message || 'Something went wrong. Please try again.';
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

    const handleChangeSelect = useCallback((name, value) => {
        setFormData((prev) => {
            const newData = { ...prev, [name]: value };

            if (name === 'type' && value === 'head') {
                newData.url = '';
                newData.active = '';
                newData.can = null;
            }

            return newData;
        });

        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: null }));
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
            formData[key] !== (DataEdit?.[key] || '')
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

    // Effects
    useEffect(() => {
        if (DataEdit && isUpdateMode) {
            setFormData({
                permission_name: DataEdit.name || '',
                id: DataEdit.id || '',
                uuid: DataEdit.uuid || '',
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

                        <div className={`flex flex-col md:w-[15rem] xl:w-1/6 gap-y-1`}>
                            <label className='font-semibold text-sm' htmlFor='permission-name'>
                                Permission Name
                                <span className='font-semibold text-red-600 ml-1'>*</span>
                            </label>
                            <input
                                type={"text"}
                                id={"permission-name"}
                                name={"permission_name"}
                                value={formData?.permission_name ?? ""}
                                onChange={handleInputChange}
                                placeholder="Permission Name"
                                className={`px-2 py-1 border rounded-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors?.permission_name ? 'border-red-500 bg-red-50' : 'border-gray-400 hover:border-gray-500'}`}
                                autoComplete={'off'}
                                aria-invalid={!!errors?.permission_name}
                                aria-describedby={!errors?.permission_name ? `permission-name-error` : undefined}
                            />
                            {errors?.permission_name && (
                                <div id={`permission-name-error`} className="text-red-600 px-2" role="alert">
                                    {errors?.permission_name?.map((message, index) => (
                                        <div key={index} className='text-sm'>• {message}</div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* <div className={`flex flex-col md:w-[15rem] xl:w-1/6 gap-y-1`}>
                            <label className='font-semibold text-sm' htmlFor='permission-name'>
                                Permission Type
                                <span className='font-semibold text-red-600 ml-1'>*</span>
                            </label>
                            <input
                                type={"text"}
                                id={"permission-name"}
                                name={"permission_name"}
                                value={formData?.permission_name ?? ""}
                                onChange={handleInputChange}
                                placeholder="Permission Name"
                                className={`px-2 py-1 border rounded-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors?.permission_name ? 'border-red-500 bg-red-50' : 'border-gray-400 hover:border-gray-500'}`}
                                autoComplete={'off'}
                                aria-invalid={!!errors?.permission_name}
                                aria-describedby={!errors?.permission_name ? `permission-name-error` : undefined}
                            />
                            {errors?.permission_name && (
                                <div id={`permission-name-error`} className="text-red-600 px-2" role="alert">
                                    {errors?.permission_name?.map((message, index) => (
                                        <div key={index} className='text-sm'>• {message}</div>
                                    ))}
                                </div>
                            )}
                        </div> */}

                        <div className={`flex flex-col md:w-[15rem] xl:w-1/6 gap-y-1`}>
                            <label className="font-semibold text-sm">
                                Permission Type <span className="text-red-600">*</span>
                            </label>
                            <Select
                                options={options.types}
                                value={formData?.type != null ? options.types?.find(item => item.value == formData?.type ) : null}
                                onChange={(opt) => handleChangeSelect('type', opt?.value)}
                                className={errors?.type ? 'border-red-500' : ''}
                                placeholder="Select type"
                            />
                            {/* <VirtualizedSelect
                                options={options.types}
                                value={selectedType}
                                onChange={(opt) => handleChange('type', opt?.value)}
                                className={errors.type ? 'border-red-500' : ''}
                                placeholder="Select type"
                                menuClassName="border-purple-300"
                                optionClassName="text-purple-800"
                            /> */}

                            {errors?.type && (
                                <div className="text-red-600 text-sm">
                                    {Array.isArray(errors.type) ? errors.type[0] : errors.type}
                                </div>
                            )}
                        </div>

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
            </form >
        </div >
    );
};

export default Form;
