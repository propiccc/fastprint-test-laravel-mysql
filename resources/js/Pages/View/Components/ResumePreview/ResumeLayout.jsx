import React from 'react'

const ResumeLayout = ({ data, photoDataUrl }) => {
  const formatBullets = (text) => {
    if (!text) return null
    return text
      .split('\n')
      .filter((l) => l.trim())
      .map((line, i) => (
        <li key={i} className="text-[14px] leading-snug mb-1">
          {line.replace(/^[-•]\s*/, '')}
        </li>
      ))
  }

  return (
    <div className="w-full h-full bg-white p-10 text-slate-900 font-serif leading-relaxed">
      {/* HEADER */}
      <div className="flex gap-6 mb-6">
        {photoDataUrl && (
          <img
            src={photoDataUrl}
            className="w-[130px] h-[160px] object-cover border border-slate-400"
          />
        )}

        <div className="flex-1">
          <h1 className="text-[28px] font-bold tracking-wide">
            {data.personal.name || 'FULL NAME'}
          </h1>

          {/* Contact */}
          <div className="text-[14px] mt-1">
            {[data.personal.phone, data.personal.email]
              .filter(Boolean)
              .join(' • ')}
          </div>

          {data.personal.linkedin || data.personal.portfolio ? (
            <div className="text-[14px] mt-1 text-slate-700">
              {data.personal.linkedin && (
                <span>
                  {data.personal.linkedin.replace('https://', '')}
                </span>
              )}
              {data.personal.linkedin && data.personal.portfolio && (
                <span> • </span>
              )}
              {data.personal.portfolio && (
                <span>
                  {data.personal.portfolio.replace('https://', '')}
                </span>
              )}
            </div>
          ) : null}

          {data.personal.address && (
            <div className="text-[14px] mt-1">
              {data.personal.address}
            </div>
          )}
        </div>
      </div>

      {/* SUMMARY */}
      {data.personal.description && (
        <p className="text-[14px] text-justify mb-6 leading-[1.45]">
          {data.personal.description}
        </p>
      )}

      {/* EXPERIENCE */}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-[18px] font-bold border-b border-slate-400 pb-1">
            Work Experiences
          </h2>

          <div className="mt-3 space-y-4">
            {data.experience.map((exp) => (
              <div key={exp.id} className="experience-item">
                {/* Company + Date */}
                <div className="flex justify-between font-semibold text-[15px]">
                  <span>{exp.company}</span>
                  <span className="text-[14px]">
                    {exp.start_date} – {exp.current ? 'Present' : exp.end_date}
                  </span>
                </div>

                {/* Role */}
                <div className="italic text-[14px] mt-[2px]">
                  {exp.role}
                </div>

                {/* Description bullets */}
                {exp.description && (
                  <ul className="mt-1 ml-5 list-disc">
                    {formatBullets(exp.description)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* EDUCATION */}
      {data.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-[18px] font-bold border-b border-slate-400 pb-1">
            Education
          </h2>

          <div className="mt-3 space-y-3">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between text-[15px] font-semibold">
                  <span>{edu.institution}</span>
                  <span className="text-[14px] text-slate-700">
                    {edu.year}
                  </span>
                </div>

                <div className="italic text-[14px]">
                  {edu.degree}
                  {edu.department ? `, ${edu.department}` : ''}
                  {edu.gpa ? `, GPA ${edu.gpa}` : ''}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ORGANIZATION */}
      {data.organization.length > 0 && (
        <div className="mb-6">
          <h2 className="text-[18px] font-bold border-b border-slate-400 pb-1">
            Organization Experience
          </h2>

          <div className="mt-3 space-y-3">
            {data.organization.map((org) => (
              <div key={org.id}>
                <div className="flex justify-between text-[15px] font-semibold">
                  <span>{org.position}</span>
                  <span className="text-[14px] text-slate-700">
                    {org.startDate} – {org.endDate || 'Present'}
                  </span>
                </div>

                <div className="italic text-[14px]">{org.organization}</div>

                {org.description && (
                  <ul className="ml-5 mt-1 list-disc">
                    {formatBullets(org.description)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SKILLS */}
      {data.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-[18px] font-bold border-b border-slate-400 pb-1">
            Skills
          </h2>

          <ul className="ml-5 mt-3 list-disc space-y-1">
            {data.skills.map((skill) => (
              <li key={skill.id} className="text-[14px]">
                <span className="font-semibold">{skill.category}</span>
                {skill.year && <span> ({skill.year})</span>}
                {skill.detail && <span>: {skill.detail}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default ResumeLayout
