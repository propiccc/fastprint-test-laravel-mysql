import { jsPDF } from 'jspdf'
import html2canvas from 'html2canvas'

/**
 * Generate PDF with custom styling matching ResumePreviewLayout
 * @param {Object} resumeData - Resume data object
 * @param {string} fileName - Output file name
 */
export const generateStyledResumePDF = async (resumeData, fileName = 'resume.pdf') => {
  try {
    const { personal, experience, education, organization = [], skills } = resumeData

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    })

    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()
    const margin = 15
    const contentWidth = pageWidth - margin * 2
    let yPosition = margin

    // Helper function to add new page if needed
    const checkPageBreak = (spaceNeeded = 25) => {
      if (yPosition > pageHeight - spaceNeeded) {
        pdf.addPage()
        yPosition = margin
      }
    }

    // Helper function to format bullet points
    const formatBulletPoints = (text) => {
      if (!text) return []
      return text.split('\n').filter(line => line.trim())
    }

    const justifyText = (
    pdf,
    textLines,
    x,
    y,
    maxWidth,
    lineHeight,
    compensate = 1.03 // <— faktor kompensasi
    ) => {
    textLines.forEach((line, idx) => {
        const words = line.trim().split(/\s+/)

        // Last line → normal
        if (idx === textLines.length - 1 || words.length === 1) {
        pdf.text(line, x, y)
        y += lineHeight
        return
        }

        // Calculate width WITHOUT spaces
        const pureLine = words.join(' ')
        const pureWidth = pdf.getTextWidth(pureLine)

        // Normal space width
        const standardSpace = pdf.getTextWidth(' ')

        const totalSpaceAvailable =
        maxWidth - pureWidth + (standardSpace * (words.length - 1))

        // compensate supaya lebih mepet kanan
        const spaceWidth =
        (totalSpaceAvailable / (words.length - 1)) * compensate

        let cursorX = x
        words.forEach((word) => {
        pdf.text(word, cursorX, y)
        cursorX += pdf.getTextWidth(word) + spaceWidth
        })

        y += lineHeight
    })

    return y
    }


    // ===== HEADER / PERSONAL INFO =====
    // Name
    pdf.setFontSize(24)
    pdf.setFont('Helvetica', 'bold')
    yPosition += 5
    pdf.text((personal.name || 'RESUME').toUpperCase(), margin, yPosition)
    yPosition += 5

    // Contact info
    pdf.setFontSize(9)
    pdf.setFont('Helvetica', 'normal')
    const contactParts = []
    if (personal.phone) contactParts.push(personal.phone)
    if (personal.email) contactParts.push(personal.email)
    if (personal.linkedin) contactParts.push('LinkedIn')
    if (personal.portfolio) contactParts.push('Portfolio')

    const contactInfo = contactParts.join(' | ')
    pdf.text(contactInfo, margin, yPosition)
    yPosition += 5

    // Address
    if (personal.address) {
      pdf.setFontSize(9)
      pdf.text(personal.address, margin, yPosition)
      yPosition += 5
    }

    yPosition += 3

    // Professional summary
    if (personal.description) {
      checkPageBreak(15)
      pdf.setFontSize(9)
      pdf.setFont('Helvetica', 'normal')
      pdf.setTextColor(116, 116, 116)
      const descLines = pdf.splitTextToSize(personal.description, contentWidth)


        yPosition = justifyText(
            pdf,
            descLines,
            margin,
            yPosition,
            contentWidth,
            4,
        )
      pdf.setTextColor(0, 0, 0)
      yPosition += 5
    }

    // ===== WORK EXPERIENCE =====
    if (experience && experience.length > 0) {
      checkPageBreak(20)

      pdf.setFontSize(12)
      pdf.setFont('Helvetica', 'bold')
      pdf.text('WORK EXPERIENCE', margin, yPosition)
      yPosition += 2
      pdf.setDrawColor(0, 0, 0)
      pdf.line(margin, yPosition - 1, pageWidth - margin, yPosition - 1)
      yPosition += 4

      experience.forEach((exp) => {
        checkPageBreak(15)

        // Company + Date
        pdf.setFont('Helvetica', 'bold')
        pdf.setFontSize(10)
        pdf.text(exp.company, margin, yPosition)

        pdf.setFont('Helvetica', 'italic')
        pdf.setFontSize(9)
        pdf.setTextColor(116, 116, 116)
        const dateText = `${exp.startDate} – ${exp.endDate || 'Present'}`
        const dateWidth = pdf.getTextWidth(dateText)
        pdf.text(dateText, pageWidth - margin - dateWidth, yPosition)
        yPosition += 4
        pdf.setTextColor(0, 0, 0)

        // Role
        pdf.setFont('Helvetica', 'italic')
        pdf.setFontSize(8)
        pdf.text(exp.role, margin, yPosition)
        yPosition += 4

        // Description bullets
        if (exp.description) {
          const bullets = formatBulletPoints(exp.description)
          bullets.forEach((bullet) => {
            checkPageBreak(8)
            pdf.setFont('Helvetica', 'normal')
            pdf.setFontSize(8.5)
            const trimmed = bullet.replace(/^[-•]\s*/, '')
            const wrappedText = pdf.splitTextToSize(trimmed, contentWidth - 5)
            wrappedText.forEach((line, idx) => {
              if (idx === 0) {
                pdf.text('• ' + line, margin + 2, yPosition)
              } else {
                pdf.text(line, margin + 5, yPosition)
              }
              yPosition += 3.5
            })
          })
        }

        yPosition += 2
      })

      yPosition += 2
    }

    // ===== EDUCATION =====
    if (education && education.length > 0) {
      checkPageBreak(20)

      pdf.setFontSize(11)
      pdf.setFont('Helvetica', 'bold')
      pdf.text('EDUCATION', margin, yPosition)
      yPosition += 2
      pdf.setDrawColor(0, 0, 0)
      pdf.line(margin, yPosition - 1, pageWidth - margin, yPosition - 1)
      yPosition += 4

      education.forEach((edu) => {
        checkPageBreak(12)

        // Institution + Year
        pdf.setFont('Helvetica', 'bold')
        pdf.setFontSize(10)
        pdf.text(edu.institution, margin, yPosition)

        pdf.setFont('Helvetica', 'italic')
        pdf.setFontSize(9)
        pdf.setTextColor(116, 116, 116)
        const yearWidth = pdf.getTextWidth(edu.year)
        pdf.text(edu.year, pageWidth - margin - yearWidth, yPosition)
        pdf.setTextColor(0, 0, 0)
        yPosition += 5

        // Degree + Department + GPA
        pdf.setFont('Helvetica', 'italic')
        pdf.setFontSize(9)
        let degreeText = edu.degree || ''
        if (edu.department) degreeText += `, ${edu.department}`
        if (edu.gpa) degreeText += `, ${edu.gpa}`
        pdf.text(degreeText, margin, yPosition)
        yPosition += 5
      })

      yPosition += 2
    }

    // ===== ORGANIZATION =====
    if (organization && organization.length > 0) {
      checkPageBreak(20)

      pdf.setFontSize(11)
      pdf.setFont('Helvetica', 'bold')
      pdf.text('ORGANIZATION EXPERIENCE', margin, yPosition)
      yPosition += 2
      pdf.setDrawColor(0, 0, 0)
      pdf.line(margin, yPosition - 1, pageWidth - margin, yPosition - 1)
      yPosition += 4

      organization.forEach((org) => {
        checkPageBreak(15)

        // Position + Date
        pdf.setFont('Helvetica', 'bold')
        pdf.setFontSize(10)
        pdf.text(org.position, margin, yPosition)

        pdf.setFont('Helvetica', 'italic')
        pdf.setFontSize(9)
        pdf.setTextColor(116, 116, 116)
        const dateText = `${org.startDate} – ${org.endDate || 'Present'}`
        const dateWidth = pdf.getTextWidth(dateText)
        pdf.text(dateText, pageWidth - margin - dateWidth, yPosition)
        pdf.setTextColor(0, 0, 0)
        yPosition += 4

        // Organization name
        pdf.setFont('Helvetica', 'italic')
        pdf.setFontSize(9)
        yPosition += 1
        pdf.text(org.organization, margin, yPosition)
        yPosition += 4

        // Description bullets
        if (org.description) {
          const bullets = formatBulletPoints(org.description)
          bullets.forEach((bullet) => {
            checkPageBreak(8)
            pdf.setFont('Helvetica', 'normal')
            pdf.setFontSize(8.5)
            const trimmed = bullet.replace(/^[-•]\s*/, '')
            const wrappedText = pdf.splitTextToSize(trimmed, contentWidth - 5)
            wrappedText.forEach((line, idx) => {
              if (idx === 0) {
                pdf.text('• ' + line, margin + 2, yPosition)
              } else {
                pdf.text(line, margin + 5, yPosition)
              }
              yPosition += 3.5
            })
          })
        }

        yPosition += 2
      })

      yPosition += 2
    }

    // ===== SKILLS =====
    if (skills && skills.length > 0) {
      checkPageBreak(20)

      pdf.setFontSize(11)
      pdf.setFont('Helvetica', 'bold')
      pdf.text('SKILLS', margin, yPosition)
      yPosition += 2
      pdf.setDrawColor(0, 0, 0)
      pdf.line(margin, yPosition - 1, pageWidth - margin, yPosition - 1)
      yPosition += 4

      skills.forEach((skill) => {
        checkPageBreak(8)

        pdf.setFont('Helvetica', 'normal')
        pdf.setFontSize(8.5)

        // Build skill text: Category: detail (year)
        let skillText = skill.category || ''
        if (skill.detail) skillText += ': ' + skill.detail
        if (skill.year) skillText += ` (${skill.year})`

        // Wrap text and add bullet point
        const wrappedText = pdf.splitTextToSize(skillText, contentWidth - 5)
        wrappedText.forEach((line, idx) => {
          if (idx === 0) {
            // First line with bullet
            pdf.text('• ' + line, margin + 2, yPosition)
          } else {
            // Continuation lines indented
            pdf.text(line, margin + 5, yPosition)
          }
          yPosition += 3.5
        })

        yPosition += 2
      })
    }

    // Save PDF
    pdf.save(fileName)

    return { success: true, message: 'PDF generated successfully' }
  } catch (error) {
    console.error('Error generating styled PDF:', error)
    return { success: false, message: error.message }
  }
}
