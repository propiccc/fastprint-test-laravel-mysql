import React, { useState } from 'react'
import { useResume } from '../../../../Hooks/useResume'

const PersonalInfoStep = () => {
  const { resumeData, updatePersonal } = useResume()
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    updatePersonal({
      [name]: value
    })
  }

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = () => {
      updatePersonal({
        photoDataUrl: reader.result
      })
    }
    reader.onerror = () => {
      setErrors((prev) => ({ ...prev, photo: 'Gagal membaca file' }))
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold mb-4">Informasi Pribadi</h3>
      <p className="text-sm text-slate-600 mb-4">Bantu recruiter mengenal kamu lebih baik</p>

      {/* Photo Upload */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-medium text-sm">Foto Profil (Opsional)</span>
        </label>
        <div className="flex gap-4 items-start">
          {resumeData.personal.photoDataUrl && (
            <img
              src={resumeData.personal.photoDataUrl}
              alt="Profile"
              className="w-24 h-24 rounded-lg object-cover border border-base-300"
            />
          )}
          <div className="flex-1">
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="file-input file-input-bordered file-input-sm w-full"
            />
            <p className="text-xs text-slate-500 mt-2">Max 2MB, format: JPG, PNG</p>
          </div>
        </div>
      </div>

      {/* Nama Lengkap */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-medium">Nama Lengkap *</span>
        </label>
        <input
          type="text"
          name="name"
          value={resumeData.personal.name}
          onChange={handleChange}
          placeholder="John Doe"
          className="input input-bordered input-sm"
        />
      </div>

      {/* Email */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-medium">Email *</span>
        </label>
        <input
          type="email"
          name="email"
          value={resumeData.personal.email}
          onChange={handleChange}
          placeholder="john@example.com"
          className="input input-bordered input-sm"
        />
      </div>

      {/* Phone */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-medium">Telepon *</span>
        </label>
        <input
          type="tel"
          name="phone"
          value={resumeData.personal.phone}
          onChange={handleChange}
          placeholder="+62 812-3456-7890"
          className="input input-bordered input-sm"
        />
      </div>

      {/* Address */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-medium">Alamat</span>
        </label>
        <input
          type="text"
          name="address"
          value={resumeData.personal.address}
          onChange={handleChange}
          placeholder="Jakarta, Indonesia"
          className="input input-bordered input-sm"
        />
      </div>

      {/* LinkedIn */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-medium">LinkedIn</span>
        </label>
        <input
          type="url"
          name="linkedin"
          value={resumeData.personal.linkedin}
          onChange={handleChange}
          placeholder="https://linkedin.com/in/johndoe"
          className="input input-bordered input-sm"
        />
      </div>

      {/* Portfolio */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-medium">Portfolio / Website</span>
        </label>
        <input
          type="url"
          name="portfolio"
          value={resumeData.personal.portfolio}
          onChange={handleChange}
          placeholder="https://johndoe.com"
          className="input input-bordered input-sm"
        />
      </div>
    </div>
  )
}

export default PersonalInfoStep
