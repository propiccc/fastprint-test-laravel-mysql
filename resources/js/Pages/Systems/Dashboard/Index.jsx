import React, { useMemo } from "react";
import { ChartBarIcon, UserGroupIcon, CalendarDaysIcon, UsersIcon } from '@heroicons/react/24/outline';

const formatCurrency = (value) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
};

const StatCard = ({ title, value, icon: Icon, color = 'bg-blue-500' }) => (
    <div className="bg-white p-4 rounded-lg shadow flex items-center gap-4">
        <div className={`p-3 rounded-md text-white ${color}`}>
            <Icon className="w-6 h-6" />
        </div>
        <div>
            <div className="text-sm text-gray-500">{title}</div>
            <div className="text-2xl font-bold">{value}</div>
        </div>
    </div>
);

const Table = ({ columns, rows }) => {
    return (
        <div className="overflow-x-auto bg-white shadow rounded-lg">
            <table className="min-w-full table-auto">
                <thead className="bg-gray-50">
                    <tr>
                        {columns.map((col) => (
                            <th key={col.key} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                {col.title}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                    {rows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                            {columns.map((col) => (
                                <td key={col.key} className="px-4 py-3 align-middle text-sm text-gray-700">
                                    {col.render ? col.render(row) : row[col.key]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const Index = () => {
    // Mock data based on migrations / models
    const webinarRows = useMemo(() => [
        { uuid: 'w-1', poster_image: 'https://via.placeholder.com/160x90', description: 'Intro to React', price: 150000, status_webinar: 'upcoming', created_at: '2025-11-01' },
        { uuid: 'w-2', poster_image: 'https://via.placeholder.com/160x90', description: 'Advanced Laravel', price: 250000, status_webinar: 'published', created_at: '2025-10-20' },
        { uuid: 'w-3', poster_image: 'https://via.placeholder.com/160x90', description: 'Design Systems', price: 200000, status_webinar: 'published', created_at: '2025-11-10' },
    ], []);

    const careerPrepRows = useMemo(() => [
        { uuid: 'cp-1', class_name: 'Resume Mastery', mentor_image: 'https://via.placeholder.com/48', mentor_name: 'Ayu Santoso', description: 'Build a winning resume', price: 100000, quota: 30, created_at: '2025-09-15' },
        { uuid: 'cp-2', class_name: 'Interview Prep', mentor_image: 'https://via.placeholder.com/48', mentor_name: 'Budi Raharjo', description: 'Mock interviews and feedback', price: 175000, quota: 20, created_at: '2025-10-05' },
    ], []);

    const careerConsultRows = useMemo(() => [
        { uuid: 'cc-1', mentor_image: 'https://via.placeholder.com/48', mentor_name: 'Clara', background_story: '10 years in product', price: 300000, rating: 5, created_at: '2025-08-20' },
        { uuid: 'cc-2', mentor_image: 'https://via.placeholder.com/48', mentor_name: 'Dedi', background_story: 'Ex-engineer turned coach', price: 200000, rating: 4, created_at: '2025-11-02' },
    ], []);

    const userRows = useMemo(() => [
        { uuid: 'u-1', name: 'Rina', email: 'rina@example.com', email_verified_at: '2025-07-01', created_at: '2025-07-01' },
        { uuid: 'u-2', name: 'Arman', email: 'arman@example.com', email_verified_at: null, created_at: '2025-08-12' },
        { uuid: 'u-3', name: 'Siti', email: 'siti@example.com', email_verified_at: '2025-09-10', created_at: '2025-09-10' },
    ], []);

    const webinarCols = [
        { key: 'poster_image', title: 'Poster', render: (r) => <img src={r.poster_image} alt="poster" className="w-32 h-16 object-cover rounded" /> },
        { key: 'description', title: 'Description' },
        { key: 'price', title: 'Price', render: (r) => formatCurrency(r.price) },
        { key: 'status_webinar', title: 'Status', render: (r) => (
            <span className={`inline-block px-2 py-0.5 text-xs rounded-full ${r.status_webinar === 'published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{r.status_webinar}</span>
        ) },
        { key: 'created_at', title: 'Created' },
    ];

    const careerPrepCols = [
        { key: 'class_name', title: 'Class Name' },
        { key: 'mentor', title: 'Mentor', render: (r) => (
            <div className="flex items-center gap-3">
                <img src={r.mentor_image} alt="mentor" className="w-10 h-10 rounded-full object-cover" />
                <div className="text-sm">
                    <div className="font-medium">{r.mentor_name}</div>
                    <div className="text-xs text-gray-500">{r.description}</div>
                </div>
            </div>
        ) },
        { key: 'price', title: 'Price', render: (r) => formatCurrency(r.price) },
        { key: 'quota', title: 'Quota' },
        { key: 'created_at', title: 'Created' },
    ];

    const careerConsultCols = [
        { key: 'mentor', title: 'Mentor', render: (r) => (
            <div className="flex items-center gap-3">
                <img src={r.mentor_image} alt="mentor" className="w-10 h-10 rounded-full object-cover" />
                <div className="text-sm">
                    <div className="font-medium">{r.mentor_name}</div>
                    <div className="text-xs text-gray-500">{r.background_story}</div>
                </div>
            </div>
        ) },
        { key: 'background_story', title: 'Background' },
        { key: 'price', title: 'Price', render: (r) => formatCurrency(r.price) },
        { key: 'rating', title: 'Rating' },
        { key: 'created_at', title: 'Created' },
    ];

    const userCols = [
        { key: 'name', title: 'Name' },
        { key: 'email', title: 'Email' },
        { key: 'email_verified_at', title: 'Email Verified', render: (r) => (r.email_verified_at ? <span className="text-green-600 text-sm">Yes</span> : <span className="text-gray-500 text-sm">No</span>) },
        { key: 'created_at', title: 'Registered' },
    ];

    return (
        <div className="p-6 space-y-6">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold">Dashboard (Mock)</h1>
                    <div className="text-sm text-gray-500">Data mockup berdasarkan migration dan model, tanpa API</div>
                </div>
                <div className="flex items-center gap-3">
                    <button className="btn btn-sm btn-outline">Refresh</button>
                    <button className="btn btn-sm btn-primary">Create</button>
                </div>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Webinar Series" value={webinarRows.length} icon={ChartBarIcon} color="bg-sky-500" />
                <StatCard title="Career Prep" value={careerPrepRows.length} icon={CalendarDaysIcon} color="bg-indigo-600" />
                <StatCard title="Consultations" value={careerConsultRows.length} icon={UserGroupIcon} color="bg-emerald-500" />
                <StatCard title="Users" value={userRows.length} icon={UsersIcon} color="bg-rose-500" />
            </section>

            <section className="space-y-6">
                <div>
                    <h2 className="text-lg font-medium mb-3">Webinar Series</h2>
                    <Table columns={webinarCols} rows={webinarRows} />
                </div>

                <div>
                    <h2 className="text-lg font-medium mb-3">Career Prep Mastery</h2>
                    <Table columns={careerPrepCols} rows={careerPrepRows} />
                </div>

                <div>
                    <h2 className="text-lg font-medium mb-3">Career Consultation</h2>
                    <Table columns={careerConsultCols} rows={careerConsultRows} />
                </div>

                <div>
                    <h2 className="text-lg font-medium mb-3">Users</h2>
                    <Table columns={userCols} rows={userRows} />
                </div>
            </section>
        </div>
    );
};

export default Index;
