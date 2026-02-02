import React, { useRef, useCallback, useState } from 'react'
import { useResume } from '../../../../Hooks/useResume'
import { Download, FileText, Check, Printer, AlertCircle } from 'lucide-react'
import { ResumeTemplate } from '../ResumeComponents/ResumeTemplate'


import { PDFDownloadLink } from '@react-pdf/renderer'
import ExportPDF from "./ExportPDF"


export const ReviewForm = () => {
  const { resumeData, handleExportPDF } = useResume()
  const printRef = useRef(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState(null)

  // Optimized print handler with best practices
  const handlePrint = useCallback(() => {
    if (!printRef.current) return
    setError(null)

    try {
      const printWindow = window.open('', '', 'width=900,height=800')
      if (!printWindow) {
        setError('Pop-up blocked. Please allow pop-ups for printing.')
        return
      }

      const content = printRef.current.innerHTML

      // Minimal HTML for faster rendering
      const htmlContent = `<!DOCTYPE html>
            <html>
            <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${resumeData?.personal?.name || 'Resume'}</title>
            <style>
            * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            @page { margin: 0.5cm; size: A4; }
            body { margin: 0; padding: 0; background: white; font-family: Arial, sans-serif; }
            html { margin: 0; padding: 0; }
            </style>
            </head>
            <body>${content}</body>
            </html>`

      printWindow.document.write(htmlContent)
      printWindow.document.close()

      // Single focus & print without delay
      printWindow.focus()
      printWindow.print()
    } catch (err) {
      console.error('Print error:', err)
      setError('Failed to print. Please try again.')
    }
  }, [resumeData?.personal?.name])

  // Optimized PDF download using native browser Print API
  const handleDownloadPDF = useCallback(() => {
    if (!printRef.current) return
    setError(null)
    setIsGenerating(true)

    try {
      // Disable scroll anchoring to prevent "too many consecutive adjustments" warning
      const htmlElement = document.documentElement
      const bodyElement = document.body
      const originalHTMLOverflow = htmlElement.style.overflow
      const originalBodyOverflow = bodyElement.style.overflow

      htmlElement.style.overflow = 'hidden'
      bodyElement.style.overflow = 'hidden'

      // Get resume element and extract content
      const element = printRef.current
      if (!element) throw new Error('Resume not found')

      // Extract innerHTML
      const rawHTML = element.innerHTML

      // Sanitize HTML: Remove all problematic CSS and classes
      let cleanHTML = rawHTML
        // Remove all class attributes (Tailwind classes)
        .replace(/\s+class="[^"]*"/g, '')
        .replace(/\s+class='[^']*'/g, '')
        // Remove style attributes with oklch or CSS variables
        .replace(/style="([^"]*)(?:oklch|var\([^)]*\))([^"]*)"/g, 'style="$1$2"')
        // Remove empty style attributes
        .replace(/style=""\s*/g, '')
        // Remove any data attributes
        .replace(/\s+data-[^=]*="[^"]*"/g, '')

      // Create safe, minimal HTML document
      const safeHTML = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${resumeData?.personal?.name || 'Resume'}</title>
<style>
* {
  -webkit-print-color-adjust: exact !important;
  print-color-adjust: exact !important;
  box-sizing: border-box;
}
@page {
  margin: 0.5cm;
  size: A4;
}
html, body {
  margin: 0;
  padding: 0;
  background: white;
  color: #000;
  font-family: Arial, sans-serif;
}
body {
  font-size: 13px;
  line-height: 1.5;
}
h1, h2 { page-break-after: avoid; }
section, .section { page-break-inside: avoid; }
</style>
</head>
<body>
${cleanHTML}
</body>
</html>`

      // Create blob from safe HTML string
      const blob = new Blob([safeHTML], { type: 'text/html; charset=utf-8' })
      const url = URL.createObjectURL(blob)

      // Open in new window and trigger print dialog
      const printWindow = window.open(url)
      if (!printWindow) {
        setError('Pop-up blocked. Please allow pop-ups for PDF generation.')
        // Restore scroll anchoring settings
        htmlElement.style.overflow = originalHTMLOverflow
        bodyElement.style.overflow = originalBodyOverflow
        setIsGenerating(false)
        return
      }

      // Wait for page to load, then print, then cleanup
      printWindow.onload = () => {
        setTimeout(() => {
          printWindow.print()
          // Close window and cleanup after print dialog
          setTimeout(() => {
            printWindow.close()
            URL.revokeObjectURL(url)
            // Restore scroll anchoring settings
            htmlElement.style.overflow = originalHTMLOverflow
            bodyElement.style.overflow = originalBodyOverflow
            setIsGenerating(false)
          }, 1000)
        }, 500)
      }

      // Fallback: close and cleanup if window fails to load
      setTimeout(() => {
        if (printWindow && !printWindow.closed) {
          try {
            printWindow.close()
          } catch (e) {
            console.warn('Could not close print window:', e)
          }
          URL.revokeObjectURL(url)
          htmlElement.style.overflow = originalHTMLOverflow
          bodyElement.style.overflow = originalBodyOverflow
          setIsGenerating(false)
        }
      }, 10000)
    } catch (err) {
      console.error('PDF generation error:', err)
      setError(`Failed to generate PDF: ${err.message}`)
      setIsGenerating(false)
      // Restore scroll anchoring settings in case of error
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [resumeData?.personal?.name])


  const scoreItems = [
    { label: 'Nama', value: resumeData?.personal?.name, icon: '👤' },
    { label: 'Email', value: resumeData?.personal?.email, icon: '✉️' },
    { label: 'Telepon', value: resumeData?.personal?.phone, icon: '📞' },
    { label: 'Professional Summary', value: resumeData?.personal?.description, icon: '📝' },
    { label: 'Pengalaman', value: (resumeData?.experience?.length || 0) > 0, icon: '💼' },
    { label: 'Pendidikan', value: (resumeData?.education?.length || 0) > 0, icon: '🎓' },
    { label: 'Keterampilan', value: (resumeData?.skills?.length || 0) > 0, icon: '⭐' }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-base-content">Review resume kamu</h2>
        <p className="text-sm text-base-content/60 mt-1">Periksa kembali semua data sebelum diunduh</p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="card bg-error/10 border-2 border-error p-4 flex gap-3">
          <AlertCircle className="w-5 h-5 text-error flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-error">{error}</p>
            <button
              onClick={() => setError(null)}
              className="text-xs text-error/70 hover:text-error mt-1 underline"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* Checklist */}
      <div className="card bg-base-200 p-4 space-y-3">
        <h3 className="font-semibold text-base-content">Kompletasi Checklist</h3>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            {resumeData?.personal?.name ? (
              <Check className="w-5 h-5 text-success" />
            ) : (
              <div className="w-5 h-5 border-2 border-base-content/20 rounded" />
            )}
            <span className="text-base-content/80">Informasi Personal Lengkap</span>
          </div>
          <div className="flex items-center gap-2">
            {(resumeData?.experience?.length || 0) > 0 ? (
              <Check className="w-5 h-5 text-success" />
            ) : (
              <div className="w-5 h-5 border-2 border-base-content/20 rounded" />
            )}
            <span className="text-base-content/80">Pengalaman Kerja ({resumeData?.experience?.length || 0} entries)</span>
          </div>
          <div className="flex items-center gap-2">
            {(resumeData?.education?.length || 0) > 0 ? (
              <Check className="w-5 h-5 text-success" />
            ) : (
              <div className="w-5 h-5 border-2 border-base-content/20 rounded" />
            )}
            <span className="text-base-content/80">Pendidikan ({resumeData?.education?.length || 0} entries)</span>
          </div>
          <div className="flex items-center gap-2">
            {(resumeData?.skills?.length || 0) > 0 ? (
              <Check className="w-5 h-5 text-success" />
            ) : (
              <div className="w-5 h-5 border-2 border-base-content/20 rounded" />
            )}
            <span className="text-base-content/80">Keterampilan ({resumeData?.skills?.length || 0} entries)</span>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* Export Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">

        <div className="mt-4 flex justify-center">
          <PDFDownloadLink
            document={<ExportPDF resumeData={resumeData} />}
            fileName={`${resumeData.personal.name}-resume.pdf`}
            className="btn btn-primary"
          >
            {({ loading }) =>
              loading ? "Generating PDF..." : "Download"
            }
          </PDFDownloadLink>
        </div>
        </div>

      {/* <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            padding: 0;
            margin: 0;
          }
        }
      `}</style> */}
    </div>
  )
}

export default ReviewForm
