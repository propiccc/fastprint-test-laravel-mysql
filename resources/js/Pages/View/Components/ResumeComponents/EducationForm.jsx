import React, { useState } from 'react'
import { useResume } from '../../../../Hooks/useResume'
import { Plus, Trash2, Lightbulb, Pencil } from 'lucide-react'
import { Label, Input, Button, Card, CardContent, Alert, AlertDescription, Calender } from './ui'

export const EducationForm = () => {
  const { resumeData, addEducation, updateEducation, removeEducation } = useResume()

  const [editingId, setEditingId] = useState(null)

  const [formData, setFormData] = useState({
    institution: '',
    location: '',
    degree: '',
    gpa: '',
    department: '',
    startDate: '',
    endDate: ''
  })

  const resetForm = () => {
    setFormData({
      institution: '',
      location: '',
      degree: '',
      gpa: '',
      department: '',
      startDate: '',
      endDate: ''
    })
    setEditingId(null)
  }

  const handleAddNew = () => {
    const { institution, degree, startDate } = formData

    if (!institution || !degree || !startDate) return

    const newEdu = {
      id: Date.now().toString(),
      ...formData,
      year: `${formData.startDate} - ${formData.endDate || 'Present'}`
    }

    addEducation(newEdu)
    resetForm()
  }

  const handleUpdate = () => {
    updateEducation(editingId, {
      ...formData,
      year: `${formData.startDate} - ${formData.endDate || 'Present'}`
    })
    resetForm()
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-base-content">Education Level</h2>
        <p className="text-sm text-base-content/60 mt-1">Mulai dari pendidikan terakhir kamu ya</p>
      </div>

      {/* Tips */}
      <Alert variant="default">
        <Lightbulb className="w-5 h-5 flex-shrink-0 text-white" />
        <AlertDescription>
          <p className="font-semibold text-white text-sm">TIPS</p>
          <p className="text-xs text-white">
            Lengkapi dengan pendidikan formal kamu untuk meningkatkan nilai resume
          </p>
        </AlertDescription>
      </Alert>

      {/* LIST EDUCATION */}
      {resumeData.education.length > 0 && (
        <div className="space-y-3">
          {resumeData.education.map((edu) => (
            <Card key={edu.id}>
              <CardContent className="flex items-start justify-between gap-4 p-4">

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-base-content truncate">
                    {edu.degree}{edu.department ? `, ${edu.department}` : ''}
                  </h3>

                  <p className="text-sm text-gray-600 text-opacity-60 truncate">
                    {edu.institution} - {edu.location}
                  </p>

                  <p className="text-xs text-gray-600 text-opacity-60 mt-1">
                    {edu.year}
                  </p>

                  {edu.gpa && (
                    <p className="text-xs text-gray-600 text-opacity-60 mt-1">
                      GPA: {edu.gpa}
                    </p>
                  )}
                </div>

                {/* ACTION BUTTONS */}
                <div className="flex items-center gap-2">

                  {/* EDIT BUTTON */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setEditingId(edu.id)
                      setFormData(edu)
                    }}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>

                  {/* DELETE */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeEducation(edu.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>

                </div>

              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* FORM */}
      <Card className="border-2 border-dashed p-6">

        {/* Tambah button (if not editing) */}
        {!editingId && (
          <Button
            variant="ghost"
            onClick={() => setEditingId("new")}
            className="w-full flex items-center justify-center gap-2 text-reka-primary hover:text-primary/80"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium">Tambah pendidikan</span>
          </Button>
        )}

        {/* FORM */}
        {editingId && (
          <div className="space-y-6 mt-4">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Institution */}
              <div className="col-span-2">
                <Label className="font-medium">Nama Sekolah / Institusi</Label>
                <Input
                  type="text"
                  placeholder="Institut Teknologi Sepuluh Nopember"
                  value={formData.institution}
                  onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                  className="mt-2 h-11"
                />
              </div>

              {/* Department */}
              <div className="col-span-2">
                <Label className="font-medium">Jurusan / Department</Label>
                <Input
                  type="text"
                  placeholder="Business Statistics / Informatics / Management"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="mt-2 h-11"
                />
              </div>

              {/* Location */}
              <div className="col-span-2">
                <Label className="font-medium">Lokasi Sekolah / Institusi</Label>
                <Input
                  type="text"
                  placeholder="Surabaya, Jawa Timur"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="mt-2 h-11"
                />
              </div>

              {/* Degree */}
              <div>
                <Label className="font-medium">Tingkat Pendidikan</Label>
                <Input
                  type="text"
                  placeholder="S1 / D3 / SMK"
                  value={formData.degree}
                  onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                  className="mt-2 h-11"
                />
              </div>

              {/* GPA */}
              <div>
                <Label className="font-medium">IPK / Nilai</Label>
                <Input
                  type="text"
                  placeholder="3.16/4.00"
                  value={formData.gpa}
                  onChange={(e) => setFormData({ ...formData, gpa: e.target.value })}
                  className="mt-2 h-11"
                />
              </div>

              {/* Dates */}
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

            {/* ACTIONS */}
            <div className="flex justify-end gap-3 pt-4">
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

export default EducationForm
