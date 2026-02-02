import React, { useEffect, useState } from "react";
import { ShieldCheckIcon } from "@heroicons/react/24/outline";
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '../../../../Utils/ApiAxios';
import toast from 'react-hot-toast';

const SettingRole = () => {
    const { uuid } = useParams();
    const queryClient = useQueryClient();

    const [permissions, setPermissions] = useState([]);
    const [selected, setSelected] = useState([]);

    const togglePermission = (id) => {
        setSelected((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
    };

    const { data: selectData, isLoading: loadingSelect } = useQuery({
        queryKey: ['permissionsSelect'],
        queryFn: async () => {
            const res = await axios.get('/api/v1/select/permission');
            return res.data?.data ?? res.data;
        }
    });

    const { data: rolePermsData, isLoading: loadingRolePerms } = useQuery({
        queryKey: ['rolePermissions', uuid],
        queryFn: async () => {
            if (!uuid) return [];
            const res = await axios.get(`/api/v1/role/${uuid}/permissions`);
            return res.data?.data ?? res.data;
        },
        enabled: !!uuid,
    });

    useEffect(() => {
        const normalized = (selectData || []).map(p => ({ id: p.value ?? p.id, name: p.label ?? p.name }));
        setPermissions(normalized);

        if (rolePermsData) {
            setSelected((rolePermsData || []).map(p => p.id));
        }
    }, [selectData, rolePermsData]);

    const saveMutation = useMutation({
        mutationFn: async (payload) => {
            const res = await axios.put(`/api/v1/role/${uuid}/permissions`, payload);
            return res.data;
        },
        onSuccess: (data) => {
            toast.success(data.message || 'Permissions saved');
            queryClient.invalidateQueries(['rolePermissions', uuid]);
            queryClient.invalidateQueries(['auth-permissions']);
        },
        onError: (err) => {
            toast.error(err.response?.data?.message || err.message || 'Failed to save permissions');
        }
    });

    const handleSave = () => {
        if (!uuid) return toast.error('Role ID tidak tersedia');
        saveMutation.mutate({ permissions: selected });
    };

    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex justify-between bg-white text-black border-b border-neutral-200 items-center bg-neutral-100 rounded-t-sm px-4 p-2 my-1">
                <nav className="breadcrumbs text-sm">
                    <ul>
                        <li>System</li>
                        <li>Master</li>
                        <li>Role Management</li>
                        <li>Role Settings</li>
                    </ul>
                </nav>
            </div>

            {/* Main Content */}
            <div className="bg-white p-4 flex-1 overflow-auto">

                <span
                    className="flex items-center gap-2 text-lg font-semibold mb-4"
                >
                    Role Setting
                </span>
                <div className="divider"></div>
                <div className="w-64">
                    {(loadingSelect || loadingRolePerms) ? (
                            <div>Loading permissions...</div>
                        ) : (
                        <ul className="space-y-2">
                                {permissions.map((perm) => (
                                    <li key={perm.id} className="flex items-center gap-x-2">
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                                type="checkbox"
                                                checked={selected.includes(perm.id)}
                                                onChange={() => togglePermission(perm.id)}
                                            className="sr-only peer"
                                        />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                                    </label>
                                    <span className="text-sm text-start">{perm.name}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
            <div className="flex flex-wrap justify-between bg-white text-black rounded-b-sm px-3 p-2 items-center border-t">
                <button onClick={handleSave} className="btn btn-sm btn-outline btn-success" disabled={saveMutation.isLoading}>
                    {saveMutation.isLoading ? 'Saving...' : 'Save Changes'}
                </button>
            </div>
        </div>
    );
};

export default SettingRole;
