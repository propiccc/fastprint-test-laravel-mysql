import React from 'react'
import { useResume } from '../../../../Hooks/useResume'
import { Card, CardHeader, CardContent } from '../ResumeComponents/ui'
import ResumeLayout from './ResumeLayout'

const ResumePreview = () => {
  const { resumeData } = useResume()

  return (
    <Card className="sticky top-0 h-screen flex flex-col rounded-lg overflow-hidden shadow-xl">
      <CardHeader className="bg-base-800 text-base-100 py-3">
        <h3 className="text-sm font-semibold">Live Preview</h3>
        <p className="text-xs text-base-100/70">Resume akan tampak seperti ini saat diunduh</p>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0">
        <ResumeLayout data={resumeData} photoDataUrl={resumeData.personal.photoDataUrl} />
      </CardContent>
    </Card>
  )
}

export default ResumePreview
