import React from 'react'
import { useResume } from '../../../../Hooks/useResume'
import { Phone, Mail, MapPin, Linkedin, Globe } from 'lucide-react'

export const ResumePreviewLayout = () => {
const { resumeData } = useResume()
const { personal, experience, education, organization = [], skills } = resumeData

const formatBulletPoints = (text) => {
if (!text) return null
const lines = text.split('\n').filter((line) => line.trim())
return lines.map((line, idx) => {
const trimmed = line.trim()
return (
<li key={idx} className="text-sm leading-snug text-base-content/90">
    {trimmed.replace(/^[-•]\s*/, '')}
</li>
)
})
}

return (
<div className="space-y-4 sticky top-4 max-h-[85vh] overflow-y-auto" style={{fontFamily: "Times New Roman, Times, serif"}}>

    {/* MAIN CARD */}
    <div className="card bg-base-100 p-10 shadow-md">

        {/* HEADER (PHOTO LEFT + TEXT RIGHT) */}
<div className="flex gap-6 mb-4 items-start">

  {/* PHOTO LEFT */}
  {personal.photoDataUrl && (
    <div className="avatar">
      <div className="w-24 h-32">
        <img src={personal.photoDataUrl} alt="Profile" />
      </div>
    </div>
  )}

  {/* RIGHT SIDE — NAME + CONTACT */}
  <div className="flex-1">

    <h1 className="text-2xl font-bold uppercase tracking-wide text-base-content mb-2">
      {personal.name || 'NAMA LENGKAP'}
    </h1>

    {/* CONTACTS */}
    <div className="flex flex-wrap items-center text-[10px] text-base-content/70 gap-[2px]">
      {personal.phone && (
        <span className="flex items-center">
          {personal.phone} •
        </span>
      )}
      {personal.email && (
        <span className="flex items-center">
          {personal.email} •
        </span>
      )}
      {personal.linkedin && (
        <span className="flex items-center">
          {personal.linkedin} •
        </span>
      )}
      {personal.portfolio && (
        <span className="flex items-center">
          {personal.portfolio}
        </span>
      )}
    </div>

    {personal.address && (
      <p className="text-[10px] text-base-content/70 mt-1">
        {personal.address}
      </p>
    )}
    {personal.description && (
        
            <div className="text-justify text-[12px] text-black leading-relaxed">
                {personal.description}
            </div>
        )}
  </div>
</div>
        {experience.length > 0 && (
        <div className="mb-4">
            <h2 className="text-base font-bold uppercase tracking-wide mb-2 border-b-2 border-black">
                Work Experience
            </h2>

            <div className="space-y-2">
                {experience.map((exp) => (
                <div key={exp.id}>
                    <div className="flex justify-between text-[14px] text-base-content">
                        <span className='font-bold'>{exp.company}</span>
                        <span className="text-[12px] text-grey-300 opacity-60">
                            {exp.startDate} – {exp.endDate || 'Present'}
                        </span>
                    </div>

                    <p className="italic text-[12px] text-base-content/80">
                        {exp.role}
                    </p>

                    {exp.description && (
                    <ul className="list-disc ml-4 mt-1">
                        {formatBulletPoints(exp.description)}
                    </ul>
                    )}
                </div>
                ))}
            </div>
        </div>
        )}

        {/* ===========================
        EDUCATION
        ============================ */}
        {education.length > 0 && (
        <div className="mb-4">
            <h2 className="text-base font-bold uppercase tracking-wide mb-2 border-b-2 border-black">
                Education
            </h2>

            <div className="space-y-3">
                {education.map((edu) => (
                <div key={edu.id}>
                    {/* Row 1: Institution + year */}
                    <div className="flex justify-between text-[14px] text-base-content">
                        <span className='font-bold'>
                            {edu.institution} - {edu.location}
                        </span>
                        <span className="text-[12px] text-grey-300 opacity-60">
                            {edu.year}
                        </span>
                    </div>

                    {/* Row 2: Degree, Department, GPA */}
                    <p className="text-[12px] italic text-base-content/80">
                        {edu.degree}
                        {edu.department ? `, ${edu.department}` : ''}
                        {edu.gpa ? `, ${edu.gpa}` : ''}
                    </p>
                </div>
                ))}
            </div>
        </div>
        )}


        {/* ===========================
        ORGANIZATION
        ============================ */}
        {organization.length > 0 && (
        <div className="mb-4">
            <h2 className="text-base font-bold uppercase tracking-wide mb-2 border-b-2 border-black">
                Organization Experience
            </h2>

            <div className="space-y-3">
                {organization.map((org) => (
                <div key={org.id}>

                    <div className="flex justify-between text-[14px] text-base-content">
                        <span className="font-bold">
                            {org.position}
                        </span>
                        <span className="text-[12px] text-grey-300 opacity-60">
                            {org.startDate} – {org.endDate || "Present"}
                        </span>
                    </div>

                    {/* Row 2 — Organization Name (match Degree row) */}
                    <p className="text-[12px] italic text-base-content/80">
                        {org.organization}
                    </p>

                    {/* Row 3 — Description (optional, same typography as Education GPA line) */}
                    {org.description && (
                    <ul className="list-disc ml-4 mt-1 text-[8px] leading-relaxed text-base-content/70">
                        {formatBulletPoints(org.description)}
                    </ul>
                    )}
                </div>
                ))}
            </div>
        </div>
        )}
        {skills.length > 0 && (
        <div className="mb-4">
            <h2 className="text-base font-bold uppercase tracking-wide mb-2 border-b-2 border-black">
            Skills
            </h2>

            <ul className="ml-4">
            {skills.map((skill) => (
                <li
                key={skill.id}
                className="list-disc text-[12px] text-base-content/80 leading-relaxed"
                >

                <span className="font-semibold">{skill.category}</span>
                {skill.year && (
                    <span className="text-[12px]"> ({skill.year})</span>
                )}
                {skill.detail && (
                    <span>: {skill.detail}</span>
                )}

                </li>
            ))}
            </ul>
        </div>
        )}

    </div>
</div>
)
}

export default ResumePreviewLayout
