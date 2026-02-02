import React, { useMemo, useCallback, useEffect, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import Select from 'react-select';
// import VirtualizedSelect from '../../../../Components/Select/BasicSelect'

import useDebounce from '../../../../Hooks/useDebounce';

// Components
import Create from '../../../../Components/Button/Create';
import Update from '../../../../Components/Button/Update';
import Cancel from '../../../../Components/Button/Cancel';
import FormLoading from '../../../../Components/Loading/FormLoading';

// API
import axios from '../../../../Utils/ApiAxios';

const FORM_TYPES = {
    CREATE: 'create',
    UPDATE: 'update',
};

const Form = ({ DataEdit, setFormToggle, Type }) => {
    const queryClient = useQueryClient();
    const isUpdateMode = Type === FORM_TYPES.UPDATE;

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        url: '',
        icon: '',
        type: '',
        parent: null,
        can: null,
        active: '',
    });

    const [errors, setErrors] = useState({});

    // Fetch permissions and menus
    const [permissions, setPermissions] = useState([]);
    const [menus, setMenus] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [permRes, menuRes] = await Promise.all([
                    axios.get('/api/v1/select/permission'),
                    axios.get('/api/v1/access_menu?limit=1000'),
                ]);


                setPermissions(permRes.data?.data || []);
                setMenus(menuRes.data.data?.data?.map(m => ({ value: m.id, label: m.name })) || []);
            } catch (err) {
                console.error('Failed to load dependencies:', err);
                toast.error('Failed to load dependencies');
            }
        };
        fetchData();
    }, []);

    // Set form data when editing
    useEffect(() => {
        if (DataEdit && isUpdateMode) {
            setFormData({
                name: DataEdit.name || '',
                url: DataEdit.url || '',
                icon: DataEdit.icon || '',
                type: DataEdit.type || '',
                parent: DataEdit.parent_id && DataEdit.parent_id !== 0 ? DataEdit.parent_id : null,
                can: DataEdit.can === null ? 'public' : DataEdit.can,
                active: DataEdit.active || '',
            });
        } else {
            setFormData({
                name: '',
                url: '',
                icon: '',
                type: '',
                parent: null,
                can: null,
                active: '',
            });
        }
        setErrors({});
    }, [DataEdit, isUpdateMode]);

    // Mutation
    const submitMutation = useMutation({
        mutationFn: async (data) => {
            const url = isUpdateMode
                ? `/api/v1/access_menu/${DataEdit.uuid}/update`
                : '/api/v1/access_menu/store';

            // Prepare data payload
            const payload = {
                name: data.name,
                icon: data.icon,
                type: data.type,
                parent: data.parent || null,
                active: data.active || null,
                can: data.can === 'public' ? 'public' : data.can,
            };

            // Only add URL if type is 'menu' and URL has value
            if (data.type === 'menu') {
                payload.url = data.url || '';
            }

            if (isUpdateMode) {
                payload._method = 'PUT';
            }

            const response = await axios.post(url, payload, {
                headers: { 'Content-Type': 'application/json' },
            });
            return response.data;
        },

        onSuccess: (data) => {
            toast.success(data.message || `Menu ${isUpdateMode ? 'updated' : 'created'} successfully`);
            queryClient.invalidateQueries(['access_menus']);
            setFormToggle(false);
        },

        onError: (error) => {
            console.error('Submit error:', error);
            if (error.response?.status === 422) {
                setErrors(error.response.data.data || {});
                toast.error('Please check your input fields');
            } else {
                toast.error(error.response?.data?.message || 'Something went wrong');
            }
        },
    });

    const handleChange = (name, value) => {
        setFormData((prev) => {
            const newData = { ...prev, [name]: value };

            // Clear URL and related fields when type changes to 'head'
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
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setErrors({});

        // Client-side validation
        const newErrors = {};

        if (!formData.name || formData.name.length < 4) {
            newErrors.name = ['Name must be at least 4 characters'];
        }

        if (!formData.icon) {
            newErrors.icon = ['Icon is required'];
        }

        if (!formData.type) {
            newErrors.type = ['Type is required'];
        }

        if (formData.type === 'menu' && !formData.url) {
            newErrors.url = ['URL is required for menu type'];
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            toast.error('Please correct the errors below');
            return;
        }

        submitMutation.mutate(formData);
    };

    const handleCancel = () => {
        if (submitMutation.isPending) return;
        setFormToggle(false);
    };

    const options = {
        parents: [{ value: null, label: 'None' }, ...menus],
        types: [
            { value: 'head', label: 'Head' },
            { value: 'menu', label: 'Menu' },
        ],
        permissions: [
            { value: 'public', label: 'Public' },
            ...permissions,
        ],
    };


    const selectedParent = options.parents.find(p => p.value == formData.parent);
    const selectedType = options.types.find(t => t.value === formData.type);
    const selectedCan = options.permissions.find(p => p.value === formData.can);

    // const debouncedIcon = useDebounce(formData.icon, 500);

    return (
        <div className="w-full bg-white rounded-sm shadow-sm mb-1">
            <div className="flex justify-between border-b border-gray-200 bg-gray-50 px-5 py-3 items-center">
                <h2 className="font-semibold text-gray-800">
                    {isUpdateMode ? 'Edit Menu' : 'Create New Menu'}
                </h2>
                {isUpdateMode && <span className="text-sm text-gray-600">ID: {DataEdit.uuid}</span>}
            </div>

            <form onSubmit={handleSubmit} className="relative">
                {submitMutation.isPending && <FormLoading />}

                <div className="p-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Name */}
                        <div className="flex flex-col gap-y-1">
                            <label className="font-semibold text-sm">
                                Menu Name <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => handleChange('name', e.target.value)}
                                className={`px-2 py-1 border rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? 'border-red-500' : 'border-gray-400'
                                    }`}
                                placeholder="Enter menu name"
                            />
                            {errors.name && (
                                <div className="text-red-600 text-sm">
                                    {Array.isArray(errors.name) ? errors.name[0] : errors.name}
                                </div>
                            )}
                        </div>

                        {/* Icon */}
                        <div className="flex flex-col gap-y-1">
                            <label className="font-semibold text-sm">
                                Icon <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.icon}
                                onChange={(e) => handleChange("icon", e.target.value)}
                                className={`px-2 py-1 border rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.icon ? "border-red-500" : "border-gray-400"
                                    }`}
                                placeholder="e.g. KeyIcon"
                            />
                            {errors.icon && (
                                <div className="text-red-600 text-sm">
                                    {Array.isArray(errors.icon) ? errors.icon[0] : errors.icon}
                                </div>
                            )}
                        </div>

                        {/* Type */}
                        <div className="flex flex-col gap-y-1">
                            <label className="font-semibold text-sm">
                                Type <span className="text-red-600">*</span>
                            </label>
                            <Select
                                options={options.types}
                                value={selectedType}
                                onChange={(opt) => handleChange('type', opt?.value)}
                                className={errors.type ? 'border-red-500' : '' + 'z-20'}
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

                            {errors.type && (
                                <div className="text-red-600 text-sm">
                                    {Array.isArray(errors.type) ? errors.type[0] : errors.type}
                                </div>
                            )}
                        </div>

                        {/* Parent */}
                        <div className="flex flex-col gap-y-1">
                            <label className="font-semibold text-sm">Parent</label>
                            <Select
                                options={options.parents}
                                value={selectedParent}
                                onChange={(opt) => handleChange('parent', opt?.value)}
                                isClearable
                                placeholder="Select parent (optional)"
                            />
                        </div>

                        {/* Conditional Fields (only if type === 'menu') */}
                        {formData.type === 'menu' && (
                            <>
                                <div className="flex flex-col gap-y-1">
                                    <label className="font-semibold text-sm">
                                        URL <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.url}
                                        onChange={(e) => handleChange('url', e.target.value)}
                                        className={`px-2 py-1 border rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.url ? 'border-red-500' : 'border-gray-400'
                                            }`}
                                        placeholder="e.g. /dashboard"
                                    />
                                    {errors.url && (
                                        <div className="text-red-600 text-sm">
                                            {Array.isArray(errors.url) ? errors.url[0] : errors.url}
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-col gap-y-1">
                                    <label className="font-semibold text-sm">Active</label>
                                    <input
                                        type="text"
                                        value={formData.active}
                                        onChange={(e) => handleChange('active', e.target.value)}
                                        className="px-2 py-1 border border-gray-400 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="e.g. dashboard"
                                    />
                                </div>

                                <div className="flex flex-col gap-y-1">
                                    <label className="font-semibold text-sm">Permission</label>
                                    <Select
                                        options={options.permissions}
                                        value={selectedCan}
                                        onChange={(opt) => handleChange('can', opt?.value)}
                                        isClearable
                                        placeholder="Select permission (optional)"
                                    />
                                </div>
                            </>
                        )}
                    </div>
                </div>

                <div className="border-t border-gray-200 px-5 py-3 bg-gray-50 flex gap-2">
                    <Cancel onClick={handleCancel} disabled={submitMutation.isPending} />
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

export default Form;
