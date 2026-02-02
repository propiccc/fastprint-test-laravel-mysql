import React, { useState } from 'react'
import { useResume } from '../../../../Hooks/useResume'
import { Trash2, Plus } from 'lucide-react'

const EducationStep = () => {
  const { resumeData, addEducation, updateEducation, removeEducation } = useResume()
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [errors, setErrors] = useState({})
  const [formData, setFormData] = useState({
    degree: '',
    institution: '',
    year: '',
    gpa: ''
  })

  const resetForm = () => {
    setFormData({
      degree: '',
      institution: '',
      year: '',
      gpa: ''
    })
    setEditingId(null)
    setErrors({})
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const e = {}
    if (!formData.degree.trim()) e.degree = 'Program studi wajib diisi'
    if (!formData.institution.trim()) e.institution = 'Institusi wajib diisi'
    if (!formData.year.trim()) e.year = 'Tahun kelulusan wajib diisi'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleAddOrUpdate = () => {
    if (!validate()) return

    if (editingId) {
      updateEducation(editingId, formData)
    } else {
      addEducation(formData)
    }
    resetForm()
    setIsAdding(false)
  }

  const handleEdit = (edu) => {
    setFormData({
      degree: edu.degree,
      institution: edu.institution,
      year: edu.year,
      gpa: edu.gpa || ''
    })
    setEditingId(edu.id)
    setIsAdding(true)
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold mb-4">Pendidikan</h3>
      <p className="text-sm text-slate-600 mb-4">Tambahkan riwayat pendidikan Anda</p>

      {/* List pendidikan */}
      <div className="space-y-3">
        {resumeData.education.length === 0 && !isAdding && (
          <div className="alert alert-info">
            <span>Belum ada pendidikan. Klik "Tambah Pendidikan" untuk memulai.</span>
          </div>
        )}

        {resumeData.education.map((edu) => (
          <div key={edu.id} className="card bg-base-200 p-4 hover:shadow-md transition">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-semibold text-base">{edu.degree}</h4>
                <p className="text-sm text-slate-600">{edu.institution}</p>
                <p className="text-xs text-slate-500 mt-1">Lulus: {edu.year}</p>
                {edu.gpa && <p className="text-xs text-slate-500">GPA: {edu.gpa}</p>}
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => handleEdit(edu)}
                  className="btn btn-sm btn-ghost"
                  title="Edit"
                >
                  Edit
                </button>
                <button
                  onClick={() => removeEducation(edu.id)}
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
            {editingId ? 'Edit Pendidikan' : 'Tambah Pendidikan Baru'}
          </h4>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Program Studi/Jurusan *</span>
            </label>
            <input
              type="text"
              name="degree"
              value={formData.degree}
              onChange={handleChange}
              placeholder="e.g. Sarjana Teknik Informatika"
              className={`input input-bordered input-sm ${errors.degree ? 'input-error' : ''}`}
            />
            {errors.degree && <span className="text-error text-xs mt-1">{errors.degree}</span>}
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Institusi/Universitas *</span>
            </label>
            <input
              type="text"
              name="institution"
              value={formData.institution}
              onChange={handleChange}
              placeholder="e.g. Universitas Indonesia"
              className={`input input-bordered input-sm ${errors.institution ? 'input-error' : ''}`}
            />
            {errors.institution && (
              <span className="text-error text-xs mt-1">{errors.institution}</span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-sm">Tahun Kelulusan *</span>
              </label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                placeholder="2023"
                className={`input input-bordered input-sm ${errors.year ? 'input-error' : ''}`}
              />
              {errors.year && <span className="text-error text-xs mt-1">{errors.year}</span>}
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-sm">GPA (Opsional)</span>
              </label>
              <input
                type="text"
                name="gpa"
                value={formData.gpa}
                onChange={handleChange}
                placeholder="3.8"
                className="input input-bordered input-sm"
              />
            </div>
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
        <button onClick={() => setIsAdding(true)} className="btn btn-outline w-full gap-2">
          <Plus size={18} /> Tambah Pendidikan
        </button>
      )}
    </div>
  )
}

export default EducationStep
