import React, { useState } from 'react'
import { useResume } from '../../../../Hooks/useResume'
import { Plus, Trash2, Lightbulb, Pencil } from 'lucide-react'
import { Label, Input, Textarea, Button, Card, CardContent, Alert, AlertDescription, Calender } from './ui'

export const ProfessionalForm = () => {
  const { resumeData, addExperience, updateExperience, removeExperience } = useResume()
  const [editingId, setEditingId] = useState(null)

  const [formData, setFormData] = useState({
    role: '',
    company: '',
    description: '',
    startDate: '',
    endDate: ''
  })

  const resetForm = () => {
    setFormData({
      role: '',
      company: '',
      description: '',
      startDate: '',
      endDate: ''
    })
    setEditingId(null)
  }

  const handleAddNew = () => {
    if (!formData.role || !formData.company) return

    const newExp = {
      id: Date.now().toString(),
      ...formData
    }

    addExperience(newExp)
    resetForm()
  }

  const handleUpdate = () => {
    updateExperience(editingId, formData)
    resetForm()
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-base-content">Pengalaman Kerja</h2>
        <p className="text-sm text-base-content/60 mt-1">Mulai dengan pengalaman terakhir kamu</p>
      </div>

      {/* Tips */}
      <Alert variant="default">
        <Lightbulb className="w-5 h-5 flex-shrink-0 text-white" />
        <AlertDescription>
          <p className="font-semibold text-white text-sm">TIPS</p>
          <p className="text-xs text-white">Gunakan format bullet "-" untuk deskripsi pekerjaan</p>
        </AlertDescription>
      </Alert>

      {/* List Experience */}
      {resumeData.experience.length > 0 && (
        <div className="space-y-3">
          {resumeData.experience.map((exp) => (
            <Card key={exp.id} className="p-4">
              <CardContent className="flex items-start justify-between gap-4">

                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{exp.role}</h3>
                  <p className="text-sm text-gray-600">{exp.company}</p>
                  <p className="text-xs text-gray-600 mt-1">
                    {exp.startDate} - {exp.endDate || 'Sekarang'}
                  </p>
                </div>

                <div className="flex items-center gap-2">

                  {/* EDIT BUTTON */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setEditingId(exp.id)
                      setFormData(exp)
                    }}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>

                  {/* DELETE BUTTON */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeExperience(exp.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>

                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Add / Edit Section */}
      <Card className="border-2 border-dashed p-6">

        {/* Button Tambah */}
        {!editingId && (
          <Button
            variant="ghost"
            onClick={() => setEditingId("new")}
            className="w-full flex items-center justify-center gap-2 text-reka-primary hover:text-primary/80"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium">Tambah pengalaman</span>
          </Button>
        )}

        {/* FORM */}
        {editingId && (
          <div className="mt-4 space-y-4">

            {/* Role & Company */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Posisi/Jabatan</Label>
                <Input
                  type="text"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  placeholder="Software Engineer"
                />
              </div>

              <div>
                <Label>Perusahaan</Label>
                <Input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="PT ABC"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <Label>Deskripsi Pekerjaan</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="- Analisis data\n- Buat dashboard\n- Kolaborasi"
                className="mt-1.5 text-sm"
              />
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Tanggal Mulai</Label>
                <Calender
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
              </div>

              <div>
                <Label>Tanggal Selesai</Label>
                <Calender
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                />
              </div>
            </div>

            {/* ACTION BUTTON */}
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={resetForm}>
                Batal
              </Button>

              {editingId === "new" ? (
                <Button onClick={handleAddNew}>Tambah</Button>
              ) : (
                <Button onClick={handleUpdate}>Update</Button>
              )}
            </div>

          </div>
        )}

      </Card>
    </div>
  )
}

export default ProfessionalForm
