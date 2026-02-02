import React, { useMemo } from 'react'

const ResumeTemplate = React.memo(({ resumeData }) => {
  if (!resumeData) return null

  const { personal = {}, experience = [], education = [], organization = [], skills = [] } = resumeData

  const formatBulletPoints = useMemo(() => {
    return (text) => {
      if (!text) return []
      return text.split('\n').filter(line => line.trim())
    }
  }, [])

  const styles = `
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    html, body {
      margin: 0;
      padding: 0;
      font-family: Arial, sans-serif;
      font-size: 13px;
      line-height: 1.5;
      color: #000;
    }
    .resume { background: white; color: #000; }
    .section { padding: 20px 24px; border-bottom: 1px solid #ddd; page-break-inside: avoid; }
    .section:first-child { padding-top: 20px; }
    .section:last-child { border-bottom: none; }
    h1 { margin: 0 0 8px 0; font-size: 26px; font-weight: 700; letter-spacing: 0.5px; }
    h2 { margin: 0 0 12px 0; font-size: 14px; font-weight: 600; border-bottom: 2px solid #000; padding-bottom: 6px; page-break-after: avoid; }
    .contact { font-size: 11px; margin: 4px 0; line-height: 1.4; }
    .item { margin-bottom: 10px; page-break-inside: avoid; }
    .item-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2px; gap: 10px; }
    .item-title { font-weight: 600; font-size: 12px; flex: 1; }
    .item-meta { font-size: 11px; color: #555; white-space: nowrap; }
    .item-subtitle { font-style: italic; font-size: 12px; color: #555; margin-bottom: 4px; }
    ul { margin: 0; padding-left: 16px; font-size: 12px; line-height: 1.4; color: #333; }
    li { margin-bottom: 3px; }
    strong { font-weight: 600; }
    @media print {
      body { margin: 0; padding: 0; } html { margin: 0; padding: 0; } @page { margin: 0.5cm; size: A4; }
      .resume { margin: 0; box-shadow: none; }
      .section { padding: 16px 20px; margin: 0; }
      h2 { margin-bottom: 8px; }
      .item { margin-bottom: 8px; }
      ul { margin: 0; padding-left: 14px; font-size: 11px; }
      li { margin-bottom: 2px; }
    }
  `

  return (
    <div style={{ background: 'white', color: '#000' }}>
      <style>{styles}</style>
      <div style={{ padding: '20px 24px', paddingBottom: '16px' }}>
        <h1 style={{ margin: '0 0 8px 0', fontSize: '26px', fontWeight: '700', letterSpacing: '0.5px' }}>
          {(personal.name || 'RESUME').toUpperCase()}
        </h1>
        <div style={{ fontSize: '11px', margin: '4px 0', lineHeight: '1.4' }}>
          {[personal.phone, personal.email, personal.linkedin, personal.portfolio]
            .filter(Boolean)
            .join(' | ')}
        </div>
        {personal.address && <div style={{ fontSize: '11px', margin: '4px 0' }}>{personal.address}</div>}
      </div>

      {personal.description && (
        <div style={{ padding: '0px 24px 0px 24px', pageBreakInside: 'avoid' }}>
          <p style={{ margin: '0', lineHeight: '1.6', fontSize: '12px', textAlign: 'justify' }}>
            {personal.description}
          </p>
        </div>
      )}

      {experience?.length > 0 && (
        <div style={{ padding: '16px 24px 0px 24px' }}>
          <h2 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: '600', borderBottom: '2px solid #000', paddingBottom: '6px', pageBreakAfter: 'avoid', lineHeight: '0.2' }}>
            WORK EXPERIENCE
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: '12px', pageBreakInside: 'avoid' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '3px', lineHeight: '0' }}>
                <span style={{ fontWeight: '600', fontSize: '12px', flex: '1' }}>{exp.company}</span>
                <span style={{ fontSize: '11px', color: '#555', whiteSpace: 'nowrap' }}>{exp.startDate}–{exp.endDate || 'Present'}</span>
              </div>
              {exp.role && <div style={{ fontStyle: 'italic', fontSize: '12px', color: '#555', marginBottom: '4px' }}>{exp.role}</div>}
              {exp.description && (
                <ul style={{ margin: '0', paddingLeft: '0px', fontSize: '12px', lineHeight: '1', color: '#000' }}>
                  {formatBulletPoints(exp.description).map((bullet, idx) => (
                    <li key={idx} style={{ marginBottom: '3px' }}>{bullet.replace(/^[-•]\s*/, ' • ')}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {organization?.length > 0 && (
        <div style={{ padding: '6px 24px 0px 24px' }}>
          <h2 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: '600', borderBottom: '2px solid #000', paddingBottom: '6px', pageBreakAfter: 'avoid', lineHeight: '0.2' }}>
            ORGANIZATION EXPERIENCE
          </h2>
          {organization.map((org) => (
            <div key={org.id} style={{ marginBottom: '12px', pageBreakInside: 'avoid' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3px', lineHeight: '0', gap: '10px' }}>
                <span style={{ fontWeight: '600', fontSize: '12px', flex: '1' }}>{org.position}</span>
                <span style={{ fontSize: '11px', color: '#555', whiteSpace: 'nowrap' }}>{org.startDate}–{org.endDate || 'Present'}</span>
              </div>
              {org.organization && <div style={{ fontStyle: 'italic', fontSize: '12px', color: '#555', marginBottom: '4px' }}>{org.organization}</div>}
              {org.description && (
                <ul style={{ margin: '0', fontSize: '12px', lineHeight: '1', paddingLeft: '0px' }}>
                  {formatBulletPoints(org.description).map((bullet, idx) => (
                    <li key={idx} style={{ marginBottom: '3px' }}>{bullet.replace(/^[-•]\s*/, ' • ')}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {education?.length > 0 && (
        <div style={{ padding: '6px 24px 0px 24px' }}>
          <h2 style={{ margin: '0 0 6px 0', fontSize: '14px', fontWeight: '600', borderBottom: '2px solid #000', paddingBottom: '6px', pageBreakAfter: 'avoid', lineHeight: '0.2' }}>
            EDUCATION
          </h2>
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: '10px', pageBreakInside: 'avoid' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2px', gap: '10px' }}>
                <span style={{ fontWeight: '600', fontSize: '12px', flex: '1' }}>{edu.institution}</span>
                <span style={{ fontSize: '11px', color: '#555', whiteSpace: 'nowrap' }}>{edu.year}</span>
              </div>
              {(edu.degree || edu.department || edu.gpa) && (
                <div style={{ fontSize: '12px', color: '#555', lineHeight:'0', marginBottom: '3px', lineHeight:'1.2' }}>
                  {[edu.degree, edu.department, edu.gpa && `GPA: ${edu.gpa}`]
                    .filter(Boolean)
                    .join(', ')}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {skills?.length > 0 && (
        <div style={{ padding: '6px 24px 0px 24px' }}>
          <h2 style={{ margin: '0 0 6px 0', fontSize: '14px', fontWeight: '600', borderBottom: '2px solid #000', paddingBottom: '6px', pageBreakAfter: 'avoid', lineHeight: '0.2' }}>
            SKILLS
          </h2>
          <ul style={{fontSize: '12px', color: '#333', paddingLeft: '0px'}}>
            {skills.map((skill) => (
              <li key={skill.id} style={{ margin: '0', fontSize: '12px', lineHeight: '1.4', color: '#333' }}>
                <strong>{skill.category}</strong>
                {skill.detail && <span>: {skill.detail}</span>}
                {skill.year && <span> ({skill.year})</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}, (prevProps, nextProps) => {
  return JSON.stringify(prevProps.resumeData) === JSON.stringify(nextProps.resumeData)
})

ResumeTemplate.displayName = 'ResumeTemplate'
export { ResumeTemplate }
export default ResumeTemplate
