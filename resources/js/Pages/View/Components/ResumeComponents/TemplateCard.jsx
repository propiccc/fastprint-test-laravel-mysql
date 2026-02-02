import React from "react"
import { Card, CardContent, Badge } from "./ui"

const TemplateCard = ({ template }) => {
  return (
    <Card>
      <div className="h-36 bg-base-200 rounded-md border border-base-300 flex items-center justify-center">
        {/* mock thumbnail */}
        <div className="w-32 h-24 bg-base-100 border border-base-300 rounded-sm flex flex-col justify-center items-start p-2 text-xs text-base-content/60">
          <div className="h-3 w-3 bg-base-300 mb-2 rounded-sm"></div>
          <div className="h-2 w-20 bg-base-300 mb-1 rounded-sm"></div>
          <div className="h-2 w-12 bg-base-300 rounded-sm"></div>
        </div>
      </div>

      <CardContent className="mt-4">
        <div className="font-semibold text-base-content">{template.name}</div>
        <div className="text-xs text-base-content/60 mt-1">{template.description}</div>
        <div className="mt-3">
          <Badge variant="outline">Default</Badge>
        </div>
      </CardContent>
    </Card>
  )
}

export default TemplateCard
