import React, { useState } from 'react'
import { useResume } from '../../../../Hooks/useResume'
import { Trash2, Plus } from 'lucide-react'

const ProfessionalStep = () => {
  const { resumeData, addExperience, updateExperience, removeExperience } = useResume()
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [errors, setErrors] = useState({})
  const [formData, setFormData] = useState({
    role: '',
    company: '',
    description: '',
    start_date: '',
    end_date: '',
    current: false
  })

  const resetForm = () => {
    setFormData({
      role: '',
      company: '',
      description: '',
      start_date: '',
      end_date: '',
      current: false
    })
    setEditingId(null)
    setErrors({})
  }

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const validate = () => {
    const e = {}
    if (!formData.role.trim()) e.role = 'Posisi/Jabatan wajib diisi'
    if (!formData.company.trim()) e.company = 'Perusahaan wajib diisi'
    if (!formData.start_date) e.start_date = 'Tanggal mulai wajib diisi'
    if (!formData.current && !formData.end_date) e.end_date = 'Tanggal selesai wajib diisi'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleAddOrUpdate = () => {
    if (!validate()) return

    if (editingId) {
      updateExperience(editingId, formData)
    } else {
      addExperience(formData)
    }
    resetForm()
    setIsAdding(false)
  }

  const handleEdit = (exp) => {
    setFormData({
      role: exp.role,
      company: exp.company,
      description: exp.description,
      start_date: exp.start_date,
      end_date: exp.end_date,
      current: exp.current || false
    })
    setEditingId(exp.id)
    setIsAdding(true)
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold mb-4">Pengalaman Profesional</h3>
      <p className="text-sm text-slate-600 mb-4">Tambahkan pengalaman kerja Anda untuk memperkuat CV</p>

      {/* List pengalaman */}
      <div className="space-y-3">
        {resumeData.experience.length === 0 && !isAdding && (
          <div className="alert alert-info">
            <span>Belum ada pengalaman. Klik tombol "Tambah Pengalaman" untuk memulai.</span>
          </div>
        )}

        {resumeData.experience.map((exp) => (
          <div key={exp.id} className="card bg-base-200 p-4 hover:shadow-md transition">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-semibold text-base">{exp.role}</h4>
                <p className="text-sm text-slate-600">{exp.company}</p>
                <p className="text-xs text-slate-500 mt-1">
                  {exp.start_date} - {exp.current ? 'Saat Ini' : exp.end_date}
                </p>
                {exp.description && (
                  <p className="text-sm text-slate-700 mt-2">{exp.description}</p>
                )}
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => handleEdit(exp)}
                  className="btn btn-sm btn-ghost"
                  title="Edit"
                >
                  Edit
                </button>
                <button
                  onClick={() => removeExperience(exp.id)}
                  className="btn btn-sm btn-ghost btn-error"
                  title="Hapus"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Form tambah/edit */}
      {isAdding && (
        <div className="card bg-base-100 border-2 border-base-300 p-4 space-y-3">
          <h4 className="font-semibold">
            {editingId ? 'Edit Pengalaman' : 'Tambah Pengalaman Baru'}
          </h4>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Posisi/Jabatan *</span>
            </label>
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="e.g. Senior Frontend Developer"
              className={`input input-bordered input-sm ${errors.role ? 'input-error' : ''}`}
            />
            {errors.role && <span className="text-error text-xs mt-1">{errors.role}</span>}
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Perusahaan *</span>
            </label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="e.g. PT Teknologi Indonesia"
              className={`input input-bordered input-sm ${errors.company ? 'input-error' : ''}`}
            />
            {errors.company && <span className="text-error text-xs mt-1">{errors.company}</span>}
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium text-sm">Deskripsi (Opsional)</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Jelaskan tanggung jawab dan pencapaian Anda..."
              rows="3"
              className="textarea textarea-bordered textarea-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-sm">Tanggal Mulai *</span>
              </label>
              <input
                type="month"
                name="start_date"
                value={formData.start_date}
                onChange={handleChange}
                className={`input input-bordered input-sm ${errors.start_date ? 'input-error' : ''}`}
              />
              {errors.start_date && <span className="text-error text-xs mt-1">{errors.start_date}</span>}
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-sm">
                  {formData.current ? 'Sekarang' : 'Tanggal Selesai'} *
                </span>
              </label>
              <input
                type="month"
                name="end_date"
                value={formData.end_date}
                onChange={handleChange}
                disabled={formData.current}
                className={`input input-bordered input-sm ${
                  errors.end_date ? 'input-error' : ''
                } ${formData.current ? 'opacity-50' : ''}`}
              />
              {errors.end_date && <span className="text-error text-xs mt-1">{errors.end_date}</span>}
            </div>
          </div>

          <div className="form-control">
            <label className="label cursor-pointer justify-start gap-2">
              <input
                type="checkbox"
                name="current"
                checked={formData.current}
                onChange={handleChange}
                className="checkbox checkbox-sm"
              />
              <span className="label-text">Saat ini bekerja di sini</span>
            </label>
          </div>

          <div className="flex gap-2 justify-end">
            <button onClick={resetForm} className="btn btn-sm btn-outline">
              Batal
            </button>
            <button onClick={handleAddOrUpdate} className="btn btn-sm btn-primary">
              {editingId ? 'Simpan Perubahan' : 'Tambah'}
            </button>
          </div>
        </div>
      )}

      {!isAdding && (
        <button
          onClick={() => setIsAdding(true)}
          className="btn btn-outline w-full gap-2"
        >
          <Plus size={18} /> Tambah Pengalaman
        </button>
      )}
    </div>
  )
}

export default ProfessionalStep
