import React from 'react'
import { useResume } from '../../../../Hooks/useResume'
import { Download, Printer } from 'lucide-react'

const ReviewStep = () => {
  const { resumeData } = useResume()

  const handleExportJSON = () => {
    const filename = `Resume_${resumeData.personal.name || 'export'}_${new Date().toISOString().split('T')[0]}.json`
    const dataStr = JSON.stringify(resumeData, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold mb-4">Review Resume</h3>
      <p className="text-sm text-slate-600 mb-4">Periksa kembali semua data sebelum menyimpan</p>

      {/* Personal Info */}
      <div className="card bg-base-100 border-l-4 border-primary p-4">
        <h4 className="font-semibold text-base mb-3">Informasi Pribadi</h4>
        <div className="space-y-2 text-sm">
          <div className="flex gap-4">
            {resumeData.personal.photoDataUrl && (
              <img
                src={resumeData.personal.photoDataUrl}
                alt="Foto Profil"
                className="w-16 h-16 rounded object-cover"
              />
            )}
            <div>
              <p>
                <strong>Nama:</strong> {resumeData.personal.name || '-'}
              </p>
              <p>
                <strong>Email:</strong> {resumeData.personal.email || '-'}
              </p>
              <p>
                <strong>Telepon:</strong> {resumeData.personal.phone || '-'}
              </p>
              {resumeData.personal.address && (
                <p>
                  <strong>Alamat:</strong> {resumeData.personal.address}
                </p>
              )}
            </div>
          </div>
          {resumeData.personal.linkedin && (
            <p>
              <strong>LinkedIn:</strong>{' '}
              <a
                href={resumeData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link link-primary"
              >
                {resumeData.personal.linkedin}
              </a>
            </p>
          )}
          {resumeData.personal.portfolio && (
            <p>
              <strong>Portfolio:</strong>{' '}
              <a
                href={resumeData.personal.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="link link-primary"
              >
                {resumeData.personal.portfolio}
              </a>
            </p>
          )}
        </div>
      </div>

      {/* Experience */}
      <div className="card bg-base-100 border-l-4 border-success p-4">
        <h4 className="font-semibold text-base mb-3">Pengalaman Profesional</h4>
        {resumeData.experience.length === 0 ? (
          <p className="text-sm text-slate-500">Tidak ada pengalaman ditambahkan</p>
        ) : (
          <div className="space-y-3">
            {resumeData.experience.map((exp) => (
              <div key={exp.id} className="border-l-2 border-slate-300 pl-3 py-2 text-sm">
                <p className="font-semibold">{exp.role}</p>
                <p className="text-slate-600">{exp.company}</p>
                <p className="text-xs text-slate-500">
                  {exp.start_date} - {exp.current ? 'Saat Ini' : exp.end_date}
                </p>
                {exp.description && (
                  <p className="text-slate-700 mt-1">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Education */}
      <div className="card bg-base-100 border-l-4 border-warning p-4">
        <h4 className="font-semibold text-base mb-3">Pendidikan</h4>
        {resumeData.education.length === 0 ? (
          <p className="text-sm text-slate-500">Tidak ada pendidikan ditambahkan</p>
        ) : (
          <div className="space-y-3">
            {resumeData.education.map((edu) => (
              <div key={edu.id} className="border-l-2 border-slate-300 pl-3 py-2 text-sm">
                <p className="font-semibold">{edu.degree}</p>
                <p className="text-slate-600">{edu.institution}</p>
                <p className="text-xs text-slate-500">Lulus: {edu.year}</p>
                {edu.gpa && <p className="text-xs text-slate-500">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Skills */}
      <div className="card bg-base-100 border-l-4 border-info p-4">
        <h4 className="font-semibold text-base mb-3">Skill</h4>
        {resumeData.skills.length === 0 ? (
          <p className="text-sm text-slate-500">Tidak ada skill ditambahkan</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {resumeData.skills.map((skill) => (
              <span key={skill.id} className="badge badge-lg">
                {skill.name} <span className="text-xs">({skill.level})</span>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="divider my-4" />
      <div className="flex flex-col sm:flex-row gap-3">
        <button onClick={handlePrint} className="btn btn-outline flex-1 gap-2">
          <Printer size={18} /> Cetak Resume
        </button>
        <button onClick={handleExportJSON} className="btn btn-primary flex-1 gap-2">
          <Download size={18} /> Download JSON
        </button>
      </div>

      <div className="alert alert-success">
        <span>✓ Semua data terlihat bagus! Klik tombol di bawah untuk menyimpan atau download.</span>
      </div>
    </div>
  )
}

export default ReviewStep
