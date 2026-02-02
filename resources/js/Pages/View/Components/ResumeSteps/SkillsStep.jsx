import React, { useState } from 'react'
import { useResume } from '../../../../Hooks/useResume'
import { Trash2, Plus } from 'lucide-react'

const SkillsStep = () => {
  const { resumeData, addSkill, updateSkill, removeSkill } = useResume()
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    level: 'intermediate' // beginner, intermediate, expert
  })

  const resetForm = () => {
    setFormData({ name: '', level: 'intermediate' })
    setEditingId(null)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleAddOrUpdate = () => {
    if (!formData.name.trim()) return

    if (editingId) {
      updateSkill(editingId, formData)
    } else {
      addSkill(formData)
    }
    resetForm()
    setIsAdding(false)
  }

  const handleEdit = (skill) => {
    setFormData({
      name: skill.name,
      level: skill.level || 'intermediate'
    })
    setEditingId(skill.id)
    setIsAdding(true)
  }

  const getLevelColor = (level) => {
    switch (level) {
      case 'beginner':
        return 'badge-warning'
      case 'intermediate':
        return 'badge-info'
      case 'expert':
        return 'badge-success'
      default:
        return 'badge'
    }
  }

  const getLevelLabel = (level) => {
    switch (level) {
      case 'beginner':
        return 'Pemula'
      case 'intermediate':
        return 'Menengah'
      case 'expert':
        return 'Ahli'
      default:
        return level
    }
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold mb-4">Skill</h3>
      <p className="text-sm text-slate-600 mb-4">Tambahkan skill dan tingkat keahlian Anda</p>

      {/* List skill */}
      <div className="space-y-3">
        {resumeData.skills.length === 0 && !isAdding && (
          <div className="alert alert-info">
            <span>Belum ada skill. Klik "Tambah Skill" untuk memulai.</span>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {resumeData.skills.map((skill) => (
            <div
              key={skill.id}
              className={`badge badge-lg gap-2 ${getLevelColor(skill.level)}`}
            >
              <span>{skill.name}</span>
              <span className="text-xs">({getLevelLabel(skill.level)})</span>
              <button
                onClick={() => removeSkill(skill.id)}
                className="badge badge-sm badge-outline badge-error cursor-pointer hover:badge-error"
                title="Hapus"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Form tambah/edit */}
      {isAdding && (
        <div className="card bg-base-100 border-2 border-base-300 p-4 space-y-3">
          <h4 className="font-semibold">
            {editingId ? 'Edit Skill' : 'Tambah Skill Baru'}
          </h4>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Nama Skill</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. React, Python, Leadership"
              className="input input-bordered input-sm"
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Tingkat Keahlian</span>
            </label>
            <select
              name="level"
              value={formData.level}
              onChange={handleChange}
              className="select select-bordered select-sm"
            >
              <option value="beginner">Pemula</option>
              <option value="intermediate">Menengah</option>
              <option value="expert">Ahli</option>
            </select>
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
          <Plus size={18} /> Tambah Skill
        </button>
      )}

      {/* Legend */}
      <div className="divider my-2" />
      <div className="text-xs text-slate-600 space-y-1">
        <div className="flex items-center gap-2">
          <span className="badge badge-warning">Pemula</span>
          <span>Baru belajar, dasar saja</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge badge-info">Menengah</span>
          <span>Pengalaman cukup, bisa digunakan</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge badge-success">Ahli</span>
          <span>Sangat mahir, berpengalaman bertahun-tahun</span>
        </div>
      </div>
    </div>
  )
}

export default SkillsStep
