import React from 'react'

export const ResumeTemplate = ({ resumeData }) => {
  if (!resumeData) return null

  const {
    personal = {},
    experience = [],
    education = [],
    organization = [],
    skills = []
  } = resumeData

  const formatBulletPoints = (text) => {
    if (!text) return []
    return text.split('\n').filter(line => line.trim())
  }

  return (
    <div className="bg-white min-h-screen print:m-0 print:p-0">
      {/* HEADER / PERSONAL INFO */}
      <div className="p-8 print:p-6 pb-4 print:pb-3 border-b-2 border-blue-600 print:border-gray-400">
        <h1 className="text-4xl print:text-3xl font-bold text-blue-600 print:text-black mb-2">
          {(personal.name || 'RESUME').toUpperCase()}
        </h1>

        {/* Contact Info */}
        <div className="flex flex-wrap gap-2 print:gap-1 text-sm print:text-xs text-gray-700 print:text-gray-800 mb-2 print:mb-1">
          {personal.phone && <span>{personal.phone}</span>}
          {personal.email && <span>•</span>}
          {personal.email && <span>{personal.email}</span>}
          {personal.linkedin && <span>•</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
          {personal.portfolio && <span>•</span>}
          {personal.portfolio && <span>{personal.portfolio}</span>}
        </div>

        {/* Address */}
        {personal.address && (
          <p className="text-sm print:text-xs text-gray-700 print:text-gray-800">
            {personal.address}
          </p>
        )}
      </div>

      {/* PROFESSIONAL SUMMARY */}
      {personal.description && (
        <div className="p-8 print:p-6 pb-4 print:pb-3 print:page-break-inside-avoid">
          <p className="text-sm print:text-xs leading-relaxed print:leading-tight text-gray-700 print:text-gray-800 text-justify print:text-left">
            {personal.description}
          </p>
        </div>
      )}

      {/* WORK EXPERIENCE */}
      {experience && experience.length > 0 && (
        <div className="p-8 print:p-6 pb-4 print:pb-3">
          <h2 className="text-2xl print:text-lg font-bold text-blue-600 print:text-black border-b-2 border-blue-600 print:border-gray-400 pb-2 print:pb-1 mb-4 print:mb-2">
            WORK EXPERIENCE
          </h2>

          <div className="space-y-4 print:space-y-2">
            {experience.map((exp) => (
              <div key={exp.id} className="print:page-break-inside-avoid">
                {/* Company + Date */}
                <div className="flex justify-between items-start mb-1 print:mb-0.5">
                  <h3 className="font-bold text-base print:text-sm text-gray-900 print:text-black">
                    {exp.company}
                  </h3>
                  <span className="text-xs print:text-xs text-gray-600 print:text-gray-700 ml-2">
                    {exp.startDate} – {exp.endDate || 'Present'}
                  </span>
                </div>

                {/* Role */}
                <p className="italic text-sm print:text-xs text-gray-700 print:text-gray-800 mb-2 print:mb-1">
                  {exp.role}
                </p>

                {/* Description */}
                {exp.description && (
                  <ul className="list-disc list-inside space-y-1 print:space-y-0.5 text-xs print:text-xs text-gray-700 print:text-gray-800 ml-1 print:ml-0">
                    {formatBulletPoints(exp.description).map((bullet, idx) => (
                      <li key={idx} className="text-xs print:text-xs leading-tight print:leading-tight">
                        {bullet.replace(/^[-•]\s*/, '')}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ORGANIZATION EXPERIENCE */}
      {organization && organization.length > 0 && (
        <div className="p-8 print:p-6 pb-4 print:pb-3">
          <h2 className="text-2xl print:text-lg font-bold text-blue-600 print:text-black border-b-2 border-blue-600 print:border-gray-400 pb-2 print:pb-1 mb-4 print:mb-2">
            ORGANIZATION EXPERIENCE
          </h2>

          <div className="space-y-4 print:space-y-2">
            {organization.map((org) => (
              <div key={org.id} className="print:page-break-inside-avoid">
                {/* Position + Date */}
                <div className="flex justify-between items-start mb-1 print:mb-0.5">
                  <h3 className="font-bold text-base print:text-sm text-gray-900 print:text-black">
                    {org.position}
                  </h3>
                  <span className="text-xs print:text-xs text-gray-600 print:text-gray-700 ml-2">
                    {org.startDate} – {org.endDate || 'Present'}
                  </span>
                </div>

                {/* Organization Name */}
                <p className="italic text-sm print:text-xs text-gray-700 print:text-gray-800 mb-2 print:mb-1">
                  {org.organization}
                </p>

                {/* Description */}
                {org.description && (
                  <ul className="list-disc list-inside space-y-1 print:space-y-0.5 text-xs print:text-xs text-gray-700 print:text-gray-800 ml-1 print:ml-0">
                    {formatBulletPoints(org.description).map((bullet, idx) => (
                      <li key={idx} className="text-xs print:text-xs leading-tight print:leading-tight">
                        {bullet.replace(/^[-•]\s*/, '')}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* EDUCATION */}
      {education && education.length > 0 && (
        <div className="p-8 print:p-6 pb-4 print:pb-3">
          <h2 className="text-2xl print:text-lg font-bold text-blue-600 print:text-black border-b-2 border-blue-600 print:border-gray-400 pb-2 print:pb-1 mb-4 print:mb-2">
            EDUCATION
          </h2>

          <div className="space-y-3 print:space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="print:page-break-inside-avoid">
                {/* Institution + Year */}
                <div className="flex justify-between items-start mb-1 print:mb-0.5">
                  <h3 className="font-bold text-base print:text-sm text-gray-900 print:text-black">
                    {edu.institution}
                  </h3>
                  <span className="text-xs print:text-xs text-gray-600 print:text-gray-700 ml-2">
                    {edu.year}
                  </span>
                </div>

                {/* Degree + Department + GPA */}
                <p className="text-sm print:text-xs text-gray-700 print:text-gray-800">
                  {[edu.degree, edu.department, edu.gpa && `GPA: ${edu.gpa}`]
                    .filter(Boolean)
                    .join(' • ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SKILLS */}
      {skills && skills.length > 0 && (
        <div className="p-8 print:p-6 print:page-break-inside-avoid">
          <h2 className="text-2xl print:text-lg font-bold text-blue-600 print:text-black border-b-2 border-blue-600 print:border-gray-400 pb-2 print:pb-1 mb-4 print:mb-2">
            SKILLS
          </h2>

          <ul className="list-disc list-inside space-y-2 print:space-y-1">
            {skills.map((skill) => (
              <li key={skill.id} className="text-sm print:text-xs text-gray-700 print:text-gray-800 leading-relaxed print:leading-tight">
                <span className="font-semibold print:font-normal">{skill.category}</span>
                {skill.detail && <span>: {skill.detail}</span>}
                {skill.year && <span> ({skill.year})</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default ResumeTemplate
