import React, { useState } from 'react'
import { useResume } from '../../../../Hooks/useResume'
import { Plus, Trash2, Lightbulb, Pencil } from 'lucide-react'
import { Label, Input, Textarea, Button, Card, CardContent, Alert, AlertDescription, Calender } from './ui'

export const OrganizationForm = () => {
  const { resumeData, addOrganization, updateOrganization, removeOrganization } = useResume()

  const [editingId, setEditingId] = useState(null)

  const [formData, setFormData] = useState({
    position: '',
    organization: '',
    description: '',
    startDate: '',
    endDate: '',
    isCurrently: false,
  })

  const resetForm = () => {
    setFormData({
      position: '',
      organization: '',
      description: '',
      startDate: '',
      endDate: '',
      isCurrently: false,
    })
    setEditingId(null)
  }

  const computeRange = (data) => {
    return `${data.startDate || ''} - ${data.isCurrently ? 'Present' : data.endDate || ''}`
  }

  const handleAddNew = () => {
    if (!formData.position || !formData.organization) return

    const newEntry = {
      id: Date.now().toString(),
      ...formData,
      range: computeRange(formData)
    }

    addOrganization(newEntry)
    resetForm()
  }

  const handleUpdate = () => {
    updateOrganization(editingId, {
      ...formData,
      range: computeRange(formData)
    })
    resetForm()
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-base-content">Pengalaman Organisasi</h2>
        <p className="text-sm text-base-content/60 mt-1">Mulai dengan pengalaman terakhir kamu</p>
      </div>

      {/* Tips */}
      <Alert variant="default">
        <Lightbulb className="w-5 h-5 flex-shrink-0 text-white" />
        <AlertDescription>
          <p className="font-semibold text-white text-sm">TIPS</p>
          <p className="text-xs text-white">
            Gunakan format bullet "-" di awal setiap poin untuk deskripsi pekerjaan
          </p>
        </AlertDescription>
      </Alert>

      {/* Existing List */}
      {resumeData.organization?.length > 0 && (
        <div className="space-y-3">
          {resumeData.organization.map((org) => (
            <Card key={org.id} className="p-4">
              <CardContent className="flex items-start justify-between gap-4">

                <div className="flex-1">
                  <h3 className="font-semibold">{org.position}</h3>
                  <p className="text-sm text-gray-600">{org.organization}</p>
                  <p className="text-xs text-gray-600 mt-1">
                    {org.range}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {/* Edit */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setEditingId(org.id)
                      setFormData(org)
                    }}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>

                  {/* Delete */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeOrganization(org.id)}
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

        {/* Button Tambah */}
        {!editingId && (
          <Button
            variant="ghost"
            onClick={() => setEditingId("new")}
            className="w-full flex items-center justify-center gap-2 text-reka-primary hover:text-primary/80"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium">Tambah pengalaman organisasi</span>
          </Button>
        )}

        {/* FORM ACTIVE */}
        {editingId && (
          <div className="mt-4 space-y-4">

            {/* Position & Organization */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Posisi/Jabatan</Label>
                <Input
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  placeholder="President, Vice President"
                />
              </div>

              <div>
                <Label>Organisasi/Komunitas</Label>
                <Input
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  placeholder="Nama Organisasi"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <Label>Deskripsi Pekerjaan</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="- Melakukan analisis data"
                className="text-sm"
              />
            </div>

            {/* Date Range */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Tanggal Mulai</Label>
                <Calender
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
              </div>

              {!formData.isCurrently && (
                <div>
                  <Label>Tanggal Selesai</Label>
                  <Calender
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  />
                </div>
              )}
            </div>

            {/* Currently Toggle */}
            <div className="flex items-center gap-2">
              <input
                id="isCurrently"
                type="checkbox"
                checked={formData.isCurrently}
                onChange={(e) => setFormData({ ...formData, isCurrently: e.target.checked })}
              />
              <Label htmlFor="isCurrently">Masih aktif / Currently active</Label>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={resetForm}>Batal</Button>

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

export default OrganizationForm
