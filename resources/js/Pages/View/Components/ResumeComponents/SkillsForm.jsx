import React, { useState } from 'react'
import { useResume } from '../../../../Hooks/useResume'
import { Plus, Trash2, Lightbulb, Pencil } from 'lucide-react'
import { Label, Input, Select, Button, Card, CardContent, Alert, AlertDescription } from './ui'

export const SkillsForm = () => {
  const { resumeData, addSkill, updateSkill, removeSkill } = useResume()
  const [editingId, setEditingId] = useState(null)

  const [formData, setFormData] = useState({
    category: '',
    year: '',
    detail: ''
  })

  // RESET FORM
  const resetForm = () => {
    setFormData({
      category: '',
      year: '',
      detail: ''
    })
    setEditingId(null)
  }

  // ADD NEW
  const handleAddNew = () => {
    if (!formData.category) return

    const newSkill = {
      id: Date.now().toString(),
      ...formData
    }

    addSkill(newSkill)
    resetForm()
  }

  // UPDATE EXISTING
  const handleUpdate = () => {
    updateSkill(editingId, formData)
    resetForm()
  }

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div>
        <h2 className="text-2xl font-bold text-base-content">Skills, Achievements & Pengalaman Lain</h2>
        <p className="text-sm text-base-content/60 mt-1">
          Curate konten yang relevan biar hiring manager langsung nge-klik.
        </p>
      </div>

      {/* TIPS */}
      <Alert variant="success">
        <Lightbulb className="w-5 h-5 flex-shrink-0 text-white" />
        <AlertDescription>
          <p className="font-semibold text-sm text-white">TIPS</p>
          <p className="text-xs text-white">
            Fokus pada kategori skill yang impactful dan kasih konteks biar makin kredibel.
          </p>
        </AlertDescription>
      </Alert>

      {/* LIST */}
      {resumeData.skills.length > 0 && (
        <div className="space-y-3">

          <p className="text-sm font-semibold text-base-content/70">Keterampilan Anda:</p>

          <div className="space-y-2">
            {resumeData.skills.map((skill) => (
              <Card key={skill.id} className="p-4 flex items-start justify-between">

                <div>
                  <p className="font-semibold">{skill.category}</p>

                  {skill.year && (
                    <p className="text-xs text-base-content/60">{skill.year}</p>
                  )}

                  {skill.detail && (
                    <p className="text-sm mt-1 text-base-content/80">{skill.detail}</p>
                  )}
                </div>

                {/* ACTIONS */}
                <div className="flex items-center gap-2">
                  {/* EDIT */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setEditingId(skill.id)
                      setFormData(skill)
                    }}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>

                  {/* DELETE */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeSkill(skill.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

              </Card>
            ))}
          </div>
        </div>
      )}

      {/* FORM CARD */}
      <Card className="border-2 border-dashed p-6">

        {/* BUTTON BUKA FORM */}
        {!editingId && (
          <Button
            variant="ghost"
            onClick={() => setEditingId("new")}
            className="w-full flex items-center gap-2 text-reka-primary hover:text-primary/80"
          >
            <Plus className="w-5 h-5" />
            Tambah kategori skill
          </Button>
        )}

        {/* FORM */}
        {editingId && (
          <div className="mt-4 space-y-4">

            {/* Category */}
            <div>
              <Label>Kategori</Label>
              <Input
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                placeholder="e.g. Software, Tools, Leadership"
              />
            </div>

            {/* Year */}
            <div>
              <Label>Tahun</Label>
              <Select
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
              >
                <option value="">Select year</option>
                {Array.from({ length: 10 }).map((_, i) => {
                  const y = 2025 - i
                  return <option key={y}>{y}</option>
                })}
              </Select>
            </div>

            {/* Detail */}
            <div>
              <Label>Detail</Label>
              <Input
                value={formData.detail}
                onChange={(e) => setFormData({ ...formData, detail: e.target.value })}
                placeholder="e.g. Ms Office, Tableau, Power BI"
              />
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={resetForm}>
                Batal
              </Button>

              {editingId === 'new' ? (
                <Button size="sm" onClick={handleAddNew}>
                  Tambah
                </Button>
              ) : (
                <Button size="sm" onClick={handleUpdate}>
                  Update
                </Button>
              )}
            </div>

          </div>
        )}

      </Card>

    </div>
  )
}

export default SkillsForm
